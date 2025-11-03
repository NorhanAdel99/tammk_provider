<template>
    <transition name="fade" appear>
        <shared-ui-space>
            <shared-ui-container>
                <provider-ui-main_title> بيانات المستخدم </provider-ui-main_title>
                <provider-ui-container>
                    <shared-ui-auth_container dashboard>

                        <!-- Replace the placeholder text with meaningful content or remove this div if not needed -->

                        <form @submit.prevent="contact_us">
                            <shared-inputs-main type="text" v-model="name" name="name" key="name"
                                :placeholder="$t('enterFullName')">
                                {{ $t("fullName") }}</shared-inputs-main>
                            <div v-if="nameValid" class="error-message mb-2">
                                {{ $t("enterValidName") }}
                            </div>
                            <div class="form-group mb-3">
                                <label class="form-label" id="phone">
                                    {{ $t("phone_number") }}
                                </label>
                                <div class="with_cun_select">
                                    <input type="number" id="phone" class="main_input form-control" v-model="phone"
                                        :placeholder="$t('enter_phone')" />
                                    <div class="card d-flex justify-content-center dropdown_card">
                                        <Dropdown v-model="selectedCountry" :options="countries" optionLabel="name">
                                            <template #value="slotProps">
                                                <div v-if="slotProps.value" class="flex-group-me gap-1">
                                                    <img :alt="slotProps.value.label" :src="slotProps.value.image"
                                                        style="width: 20px" />
                                                    <div class="f-10">
                                                        {{ slotProps.value.key }}
                                                    </div>
                                                </div>
                                                <span v-else>
                                                    {{ slotProps.placeholder }}
                                                </span>
                                            </template>
                                            <template #option="slotProps">
                                                <div class="flex-group-me gap-1">
                                                    <img :alt="slotProps.option.key" :src="slotProps.option.image"
                                                        width="20rem" />
                                                    <div>{{ slotProps.option.key }}</div>
                                                </div>
                                            </template>
                                        </Dropdown>
                                    </div>
                                </div>
                            </div>
                            <div v-if="phoneValidNum" class="error-message mb-2">
                                {{ $t("phoneValide") }}
                            </div>
                            <label class="form-label" for="checkBox">
                                الصلاحيات
                            </label>
                            <div class="flex-between">
                                <div class="d-flex gap-2 align-items-center mb-3">
                                    <label for="orders" class="congtainCheck">
                                        <input id="orders" type="checkbox" class="checkInput"
                                            v-model="orders_permission" value="0" hidden />
                                        <div class="checkShape">
                                            <font-awesome-icon :icon="['fas', 'check']" />
                                        </div>
                                    </label>
                                    <label for="checkBox" class="underline-text main_color">
                                        الطلبات
                                    </label>
                                </div>
                                <div class="d-flex gap-2 align-items-center mb-3">
                                    <label for="add_user" class="congtainCheck">
                                        <input id="add_user" type="checkbox" class="checkInput"
                                            v-model="add_employee_permission" value="0" hidden />
                                        <div class="checkShape">
                                            <font-awesome-icon :icon="['fas', 'check']" />
                                        </div>
                                    </label>
                                    <label for="checkBox" class="underline-text main_color">
                                        اضافة مستخدم
                                    </label>
                                </div>
                                <div class="d-flex gap-2 align-items-center mb-3">
                                    <label for="contact_with_admin" class="congtainCheck">
                                        <input id="contact_with_admin" type="checkbox" class="checkInput"
                                            v-model="contact_us_permission" value="0" hidden />
                                        <div class="checkShape">
                                            <font-awesome-icon :icon="['fas', 'check']" />
                                        </div>
                                    </label>
                                    <label for="checkBox" class="underline-text main_color">
                                        التواصل مع الادارة
                                    </label>
                                </div>

                            </div>
                            <div v-if="checkValid" class="error-message mb-2">
                                يجب ادخال صلاحيه
                            </div>
                        </form>
                    </shared-ui-auth_container>
                </provider-ui-container>
                <!--  -->
                <div class="d-flex gap-1 mt-3">
                    <shared-ui-btn mode="btn main_btn " @click="add_user">
                        اضافة
                    </shared-ui-btn>

                </div>
            </shared-ui-container>
        </shared-ui-space>
    </transition>
</template>

<script setup>
definePageMeta({
    middleware: 'provider'
});
/*************** import **************** */
import img from "@/assets/imgs/saudi.png";
/*************** DATA **************** */
const countries = ref([]);
const code = ref("");
const phone = ref("");
const name = ref("");
const msg = ref("");
const axios = useApi();
const toast = useToast();
const nameValid = ref(false);
const phoneValidNum = ref(false);
const allValid = ref();
const token = ref("");
const selectedCountry = ref({ key: "+966", image: img });
const orders_permission = ref("0");
const add_employee_permission = ref("0");
const contact_us_permission = ref("0");
const checkValid = ref(false);

/*************** Computed **************** */

/*************** Props **************** */

/*************** Methods **************** */

const getCountries = () => {
    axios.get("countries").then((res) => {
        countries.value = res.data.data;
    });
};
const validateForm = () => {
    const checkBox = document.getElementById("contact_with_admin");
    const checkBox_2 = document.getElementById("orders");
    const checkBox_3 = document.getElementById("add_user");

    checkValid.value = !checkBox.checked && !checkBox_2.checked && !checkBox_3.checked;
    // Validate name
    nameValid.value = !name.value.trim();


    // Validate phone number
    const phoneNumber = phone.value.toString();
    phoneValidNum.value = !/^\d{9,10}$/.test(phoneNumber);

    // Validate message

    // Check if any validation errors exist
    allValid.value = !(
        nameValid.value ||
        phoneValidNum.value ||
        checkValid.value
    );

    return allValid.value; // Return whether the form is valid
};

const add_user = () => {
    if (!validateForm()) return; // If form is not valid, do not proceed with submission

    code.value = selectedCountry.value.key.replace(/\+/g, "");
    axios
        .post("provider/add-employee", {
            name: name.value,
            phone: phone.value,
            country_code: code.value,
            add_employee_permission: add_employee_permission.value,
            contact_us_permission: contact_us_permission.value,
            orders_permission: orders_permission.value
        }, {
            headers: {
                Authorization: `Bearer ${token.value}`,
            },
        })
        .then((res) => {
            if (res.data.key === "success") {


                toast.add({
                    severity: "success",
                    detail: `${res.data.msg}`,
                    life: 2000,
                });
                name.value = ""
                phone.value = ""
                msg.value = ""
                setTimeout(() => {
                    useRouter().push({ path: "/employees" });
                }, 1000);
            } else {
                toast.add({
                    severity: "error",
                    detail: `${res.data.msg}`,
                    life: 3000,
                });
            }
        })
        .catch((err) => {
            toast.add({
                severity: "error",
                detail: `${err}`,
                life: 3000,
            });
        });


}
/*************** Mounted **************** */
onMounted(() => {
    token.value = useproviderStore().token
    getCountries();
});
</script>
<style>
/* Example transition styles */
.fade-enter-active,
.fade-leave-active {
    transition: opacity 0.5s;
}

.fade-enter,
.fade-leave-to

/* .fade-leave-active in <2.1.8 */
    {
    opacity: 0;
}

.text-danger {
    display: none;
}
</style>
