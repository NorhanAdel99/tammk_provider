<template>
    <transition name="fade" appear>
        <shared-ui-space>
            <shared-ui-container>
                <provider-ui-main_title> بيانات المستخدم </provider-ui-main_title>
                <provider-ui-container>
                    <shared-ui-auth_container dashboard>
                        <form @submit.prevent="edit_employee" v-if="user">
                            <shared-inputs-main type="text" v-model="name" name="name" key="name"
                                :placeholder="$t('enterFullName')">
                                {{ $t("fullName") }}
                            </shared-inputs-main>
                            <div v-if="nameValid" class="error-message mb-2">
                                {{ $t("enterValidName") }}
                            </div>
                            <div class="form-group mb-3">
                                <label class="form-label" id="phone">{{ $t("phone_number") }}</label>
                                <div class="with_cun_select">
                                    <input type="number" id="phone" class="main_input form-control" v-model="phone"
                                        :placeholder="$t('enter_phone')" />
                                    <div class="card d-flex justify-content-center dropdown_card">
                                        <Dropdown v-model="selectedCountry" :options="countries" optionLabel="name">
                                            <template #value="slotProps">
                                                <div v-if="slotProps.value" class="flex-group-me gap-1">
                                                    <img :alt="slotProps.value.label" :src="slotProps.value.image"
                                                        style="width: 20px" />
                                                    <div class="f-10">{{ slotProps.value.key }}</div>
                                                </div>
                                                <span v-else>{{ slotProps.placeholder }}</span>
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
                                    <label for="orders" class="congtainCheck" >
                                        <input id="orders" type="checkbox" :checked="user.orders_permission" readonly
                                            class="checkInput" v-model="orders_permission" value="1" hidden />
                                        <div class="checkShape">
                                            <font-awesome-icon :icon="['fas', 'check']" />
                                        </div>
                                    </label>
                                    <label for="checkBox" class="underline-text main_color">
                                        الطلبات
                                    </label>
                                </div>
                                <div class="d-flex gap-2 align-items-center mb-3"
                                    >
                                    <label for="add_user" class="congtainCheck">
                                        <input id="add_user" type="checkbox" :checked="add_employee_permission"
                                            class="checkInput" v-model="add_employee_permission" value="1" hidden />
                                        <div class="checkShape">
                                            <font-awesome-icon :icon="['fas', 'check']" />
                                        </div>
                                    </label>
                                    <label for="add_user" class="underline-text main_color">
                                        اضافة مستخدم
                                    </label>
                                </div>

                                <div class="d-flex gap-2 align-items-center mb-3" >
                                    <label for="contact_with_admin" class="congtainCheck">
                                        <input id="contact_with_admin" type="checkbox" :checked="user.contact_us_permission" readonly
                                            class="checkInput" v-model="contact_us_permission" value="1" hidden />
                                        <div class="checkShape">
                                            <font-awesome-icon :icon="['fas', 'check']" />
                                        </div>
                                    </label>
                                    <label for="checkBox" class="underline-text main_color">
                                        التواصل مع الادارة
                                    </label>
                                </div>
                            </div>
                            <!-- v-if="user.orders_permission" -->
                        </form>

                    </shared-ui-auth_container>

                </provider-ui-container>
                <div class="d-flex gap-1 mt-3">
                    <shared-ui-btn  mode="btn main_btn "
                    @click="edit_employee">
                        تعديل
                    </shared-ui-btn>
                   
                </div>
            </shared-ui-container>
        </shared-ui-space>
    </transition>
</template>

<script setup>
definePageMeta({
    layout: 'dashboard',
    middleware: 'provider'
});
import img from "@/assets/imgs/saudi.png";
const countries = ref([]);
const phone = ref("");
const name = ref("");
const nameValid = ref(false);
const phoneValidNum = ref(false);
const selectedCountry = ref({ key: "+966", image: img });
const code = ref("");

const user = ref(null);
const axios = useApi();
const toast = useToast();
const token = ref("");
const orders_permission = ref("");
const add_employee_permission = ref("");
const contact_us_permission = ref("");
const allValid = ref();

const getCountries = () => {
    axios.get("countries")
        .then(res => countries.value = res.data.data)
        .catch(err => console.error(err)); // Add error handling
};

const getUser = () => {
    axios.get(`provider/employee-details/${useRoute().params.id}`, {
        headers: {
            Authorization: `Bearer ${token.value}`,
        }
    })
        .then(res => {
            user.value = res.data.data;
            name.value = user.value.name; // Initialize name with user data
            phone.value = user.value.phone; // Initialize phone with user data
            contact_us_permission.value = user.value.contact_us_permission
            add_employee_permission.value = user.value.add_employee_permission
            orders_permission.value = user.value.orders_permission


        })
        .catch(err => console.error(err)); // Add error handling
};

const validateForm = () => {

// Validate name
nameValid.value = !name.value.trim();


// Validate phone number
const phoneNumber = phone.value.toString();
phoneValidNum.value = !/^\d{9,10}$/.test(phoneNumber);

// Validate message

// Check if any validation errors exist
allValid.value = !(
    nameValid.value ||
    phoneValidNum.value 
);

return allValid.value; // Return whether the form is valid
};

const edit_employee = () => {
if (!validateForm()) return; // If form is not valid, do not proceed with submission

code.value = selectedCountry.value.key.replace(/\+/g, "");
if(add_employee_permission.value === true){
            add_employee_permission.value = 1
        }else{
            add_employee_permission.value = 0
        }
        if(orders_permission.value === true){
            orders_permission.value = 1
        }else{
            orders_permission.value = 0
        }
        if(contact_us_permission.value === true){
            contact_us_permission.value = 1
        }else{
            contact_us_permission.value = 0
        }
axios
    .post(`provider/update-employee/${useRoute().params.id}?_method=put`, {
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

onMounted(() => {
    token.value = useproviderStore().token;
    getCountries();
    getUser();
});
</script>

<style>
.fade-enter-active,
.fade-leave-active {
    transition: opacity 0.5s;
}

.fade-enter,
.fade-leave-to {
    opacity: 0;
}

.text-danger {
    display: none;
}
</style>
