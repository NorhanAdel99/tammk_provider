<template>
    <transition name="fade" appear>
        <provider-layout-auth>

            <shared-ui-authTitle>
                <template v-slot:main_title>{{ $t("logIn") }}</template>
                <template v-slot:sub_title>{{ $t("please_enter_data") }}</template>
            </shared-ui-authTitle>
            <!-- Replace the placeholder text with meaningful content or remove this div if not needed -->

            <form @submit.prevent="sign_in">
                <div class="form-group mb-3">
                    <label class="form-label" id="phone">
                        {{ $t("phone_number") }}
                        <span class="text-danger"> * </span>
                    </label>
                    <div class="with_cun_select">
                        <input type="number" id="phone" class="main_input form-control text-start" v-model="phone"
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
                                        <!-- <img
                          :alt="slotProps.option.key"
                          :src="slotProps.option.image"
                          width="20rem"
                        /> -->
                                        <div class="f-10">{{ slotProps.option.key }}</div>
                                    </div>
                                </template>
                            </Dropdown>
                        </div>
                    </div>
                </div>
                <div v-if="phoneValidNum" class="error-message mb-2">
                    {{ $t("phoneValide") }}
                </div>
                <div class="flex-center">
                    <ui-btn :type="'submit'" mode="btn main_btn xlg mb-3">تسجيل</ui-btn>
                </div>
                <NuxtLink class="text-center flex-center gap-1 font-bold cursor-pointer" to="/auth/register">
                    <span class="text-muted">{{ $t("no_acc") }}</span>
                    <span>{{ $t("create_acc") }}</span>
                </NuxtLink>
            </form>

        </provider-layout-auth>
    </transition>
</template>

<script setup>

definePageMeta({
    layout: 'false',
    middleware: 'provider'
});
/*************** import **************** */
import img from "~/assets/imgs/saudi.png";
/*************** DATA **************** */
const countries = ref([]);
const code = ref("");
const phone = ref("");
const axios = useApi();
const selectedCountry = ref({ key: "+966", image: img });
const phoneValidNum = ref(false);
const allValid = ref();

/*************** Computed **************** */

/*************** Props **************** */

/*************** Methods **************** */
const validateForm = () => {

    // Validate phone number
    const phoneNumber = phone.value.toString();
    phoneValidNum.value = !/^\d{9,10}$/.test(phoneNumber) || !phone.value;
    // Determine overall form validity
    allValid.value = !(

        phoneValidNum.value
    );

    console.log('All fields valid:', allValid.value);

    return allValid.value; // Return whether the form is valid
};
const sign_in = () => {
    if (!validateForm()) {
        console.log('Form validation failed');
        return;
    }
    code.value = selectedCountry.value.key.replace(/\+/g, "");
    try {
        useproviderStore().handellogin({
            phone: phone.value,
            country_code: code.value,
            device_type: "web",
            device_id: 11111111111,
            lang: "ar",
        });
        // useAuthStore().GetCount();
    } catch (error) {
        console.error("Login error:", error);
    }
};
const getCountries = () => {
    axios.get("countries").then((res) => {
        countries.value = res.data.data;
    });
};
/*************** Mounted **************** */
onMounted(() => {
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
</style>