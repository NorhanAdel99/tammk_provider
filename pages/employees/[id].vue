<template>
    <transition name="fade" appear>
        <shared-ui-space>
            <shared-ui-container>
                <provider-ui-main_title> بيانات المستخدم </provider-ui-main_title>
                <provider-ui-container>
                    <shared-ui-auth_container dashboard>
                        <div v-if="user">
                            <shared-inputs-main readonly type="text" v-model="name" name="name" key="name"
                                :placeholder="$t('enterFullName')">
                                {{ $t("fullName") }}
                            </shared-inputs-main>
                            <div v-if="nameValid" class="error-message mb-2">
                                {{ $t("enterValidName") }}
                            </div>
                            <div class="form-group mb-3">
                                <label class="form-label" id="phone">{{ $t("phone_number") }}</label>
                                <div class="with_cun_select">
                                    <input type="number" readonly id="phone" class="main_input form-control" v-model="phone"
                                        :placeholder="$t('enter_phone')" />
                                    <div class="card d-flex justify-content-center dropdown_card">
                                        <Dropdown v-model="selectedCountry" :options="countries" optionLabel="name" disabled >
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
                                    <label for="orders" class="congtainCheck" v-if="user.orders_permission">
                                        <input id="orders" type="checkbox" checked readonly class="checkInput"
                                            v-model="orders_permission" value="1" hidden />
                                        <div class="checkShape">
                                            <font-awesome-icon :icon="['fas', 'check']" />
                                        </div>
                                    </label>
                                    <label for="checkBox" class="underline-text main_color">
                                        الطلبات
                                    </label>
                                </div>
                                <div class="d-flex gap-2 align-items-center mb-3" v-if="user.add_employee_permission">
                                    <label for="add_user" class="congtainCheck">
                                        <input id="add_user" type="checkbox" checked readonly class="checkInput"
                                            v-model="add_employee_permission" value="1" hidden />
                                        <div class="checkShape">
                                            <font-awesome-icon :icon="['fas', 'check']" />
                                        </div>
                                    </label>
                                    <label for="checkBox" class="underline-text main_color">
                                        اضافة مستخدم
                                    </label>
                                </div>
                                <div class="d-flex gap-2 align-items-center mb-3" v-if="user.contact_us_permission">
                                    <label for="contact_with_admin" class="congtainCheck">
                                        <input id="contact_with_admin" type="checkbox" checked readonly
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
                        </div>

                    </shared-ui-auth_container>
                  
                </provider-ui-container>
                <div class="d-flex gap-1 mt-3">
                        <shared-ui-btn link :to="`/employees/edit/${useRoute().params.id}`" mode="btn main_btn " @click="edit_user">
                            تعديل
                        </shared-ui-btn>
                        <button type="button" class="btn btn-danger" @click="delete_user">
                            حذف
                        </button>
                    </div>
            </shared-ui-container>
        </shared-ui-space>
    </transition>
</template>

<script setup>
definePageMeta({
    middleware: 'provider'
});
import img from "@/assets/imgs/saudi.png";
const countries = ref([]);
const phone = ref("");
const name = ref("");
const nameValid = ref(false);
const phoneValidNum = ref(false);
const selectedCountry = ref({ key: "+966", image: img });
const user = ref(null);
const axios = useApi();
const toast = useToast();
const token = ref("");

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
        })
        .catch(err => console.error(err)); // Add error handling
};

const delete_user = () => {
    axios.delete(`provider/delete-employee/${useRoute().params.id}` , {
        headers: {
            Authorization: `Bearer ${token.value}`,
        }
    })
        .then(res => {
            if (res.data.key === "success") {
                toast.add({
                    severity: "success",
                    detail: `${res.data.msg}`,
                    life: 2000,
                });
                navigateTo("/employees");
            }else{
                toast.add({
                    severity: "error",
                    detail: `${res.data.msg}`,
                    life: 2000,
                });
            }
        })
        .catch(err => console.error(err)); // Add error handling
};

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
