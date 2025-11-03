<template>
    <transition name="fade" appear>
        <shared-ui-space>
            <shared-ui-container>
                <provider-ui-main_title>{{ $t("contact_us") }}</provider-ui-main_title>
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
                                <span class="text-danger"> * </span>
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
                        <shared-inputs-main type="text" v-model="msg" name="msg" key="msg"
                            :placeholder="$t('enter_msg')" textarea>
                            {{ $t("msg") }}</shared-inputs-main>
                        <div v-if="msgValid" class="error-message mb-2">
                            {{ $t("msgValid") }}
                        </div>
                        <div class="flex-center">
                            <shared-ui-btn :type="'submit'" mode="btn main_btn xlg mb-3">{{ $t("send")
                                }}</shared-ui-btn>
                        </div>

                    </form>
                </shared-ui-auth_container>
                </provider-ui-container>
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
const msgValid = ref(false);
const nameValid = ref(false);
const phoneValidNum = ref(false);
const allValid = ref();
const token = ref("");
const selectedCountry = ref({ key: "+966", image: img });

/*************** Computed **************** */

/*************** Props **************** */

/*************** Methods **************** */

const getCountries = () => {
    axios.get("countries").then((res) => {
        countries.value = res.data.data;
    });
};
const validateForm = () => {

    // Validate name
    nameValid.value = !name.value.trim();


    // Validate phone number
    const phoneNumber = phone.value.toString();
    phoneValidNum.value = !/^\d{9,10}$/.test(phoneNumber);

    // Validate message
    msgValid.value = !msg.value.trim();

    // Check if any validation errors exist
    allValid.value = !(
        nameValid.value ||
        phoneValidNum.value ||
        msgValid.value
    );

    return allValid.value; // Return whether the form is valid
};

const contact_us = () => {
    if (!validateForm()) return; // If form is not valid, do not proceed with submission

    code.value = selectedCountry.value.key.replace(/\+/g, "");
    axios
        .post("provider/contact-us", {
            name: name.value,
            phone: phone.value,
            country_code: code.value,
            message: msg.value,
        } , {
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
                    useRouter().push({ path: "/" });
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

