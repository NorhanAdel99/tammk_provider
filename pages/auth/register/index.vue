<template>
  <transition name="fade" appear>
    <provider-layout-auth>

      <shared-ui-authTitle>
        <template v-slot:main_title>{{ $t("new_logIn") }}</template>
        <template v-slot:sub_title>{{ $t("newLoginsubTitle") }}</template>
      </shared-ui-authTitle>
      <!-- Replace the placeholder text with meaningful content or remove this div if not needed -->

      <form @submit.prevent="client_sign_up" ref="registerForm">
        <shared-inputs-uploadImg :modelValue="image" @removeImage="removeImage" name="image"
          @updateMyImgs="handleMyImgsUpdate" id="image" @update:modelValue="handleMyImgsUpdate">
        </shared-inputs-uploadImg>
        <!-- <div v-if="imageValid" class="error-message mb-2  text-center">
          {{ $t("Require_image") }}
        </div> -->
        <shared-inputs-main type="text" v-model="name" name="name" key="name" :placeholder="$t('enter_funding_body')">
          {{ $t("funding_body") }}</shared-inputs-main>
        <div v-if="nameValid" class="error-message mb-2">
          {{ $t("enterValidName") }}
        </div>
        <div class="form-group">
          <label class="form-label">
            {{ $t("main_activity") }}
            <span class="text-danger">*</span>
          </label>
          <Dropdown v-model="selectedActivity" variant="filled" :options="activies" optionLabel="name"
            :placeholder="$t('enter_Main_activity')" class="w-100 mb-2" />
        </div>
        <div v-if="activityValid" class="error-message mb-2">
          يجب ادخال النشاط الرئيسي
        </div>
        <div class="form-group">
          <label class="form-label">
            {{ $t("city") }}
            <span class="text-danger">*</span>
          </label>
          <Dropdown v-model="selectedCity" variant="filled" :options="cities" optionLabel="name"
            :placeholder="$t('select_city')" class="w-100 mb-2" />
        </div>
        <div v-if="cityValid" class="error-message mb-2">
          {{ $t("cityValid") }}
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
                    <img :alt="slotProps.value.label" :src="slotProps.value.image" style="width: 20px" />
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
                    <img :alt="slotProps.option.key" :src="slotProps.option.image" width="20rem" />
                    <div>{{ slotProps.option.key }}</div>
                  </div>
                </template>
              </Dropdown>
            </div>
          </div>
        </div>

        <div v-if="phoneValidNum" class="error-message mb-3">
          {{ $t("phoneValide") }}
        </div>
        <shared-inputs-main type="email" name="email" key="email" :placeholder="$t('enter_email')" v-model="email">
          {{ $t("email") }}</shared-inputs-main>
        <div v-if="emailValid" class="error-message mb-2">
          {{ $t("isEmailValid") }}
        </div>
        <shared-inputs-main type="number" name="id" key="id" :placeholder="$t('enter_Commercial_registration_number')"
          v-model="commercial_id">
          {{ $t("Commercial_registration_number") }} </shared-inputs-main>
        <div v-if="Commercial_registration_number_valid" class="error-message mb-2">
          {{ $t("enter_Commercial_registration_number_valid") }}
        </div>

        <shared-inputs-uploadImg identifier upload :modelValue="identity_image" @removeImage="removeImage"
          name="identity_image" identifierId="identity_image_valid" @updateMyImgs="handleMyImgsUpdate2">
          <template v-slot:title>{{ $t("Commercial_registration_image") }}</template>
          <template v-slot:sub_title>{{ $t("Commercial_registration_image_desc") }}</template>
        </shared-inputs-uploadImg>

        <div v-if="identity_image_valid" class="error-message mb-2">
          {{ $t("identity_image_valid") }}
        </div>
        <div class="d-flex gap-2 align-items-center mb-3">
          <label for="checkBox" class="congtainCheck">
            <input id="checkBox" type="checkbox" class="checkInput" hidden />
            <div class="checkShape">
              <font-awesome-icon :icon="['fas', 'check']" />
            </div>
          </label>
          <div @click="visible = true" type="button" class="underline-text font-bold">
            <span>{{ $t("accept") }} </span>
            <span class="main_color text-decoration-underline"> {{
              $t("termConditions")
            }}</span>
          </div>
        </div>
        <div v-if="checkValid" class="error-message mb-2">
          يجب الموافقة علي الشروط والاحكام
        </div>

        <div class="flex-center">
          <shared-ui-btn mode="btn main_btn rounded-2 xlg mb-3">
            {{ $t("register") }}</shared-ui-btn>
        </div>
        <NuxtLink to="/auth/login" class="text-center d-block font-bold">
          <span class="m-end-5">
            {{ $t("You_have_an_account") }}</span>
          <span class="main_color ">
            {{ $t("login") }}</span>
        </NuxtLink>
      </form>

    <Dialog v-model:visible="visible" modal header="الشروط والاحكام" :style="{ width: '50vw' }"
      :breakpoints="{ '1199px': '75vw', '575px': '90vw' }">
      <p> {{ terms }}</p>
    </Dialog>
  </provider-layout-auth>

  </transition>
</template>

<script setup>
definePageMeta({
  layout: "false",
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
const selectedActivity = ref(null);
const identity_image = ref(null);
const selectedCity = ref(null);
const cities = ref([]);
const name = ref("");
const email = ref("");
const image = ref(null);
const commercial_id = ref("");
const registerForm = ref(null);
const identity_image_valid = ref(false);
const activityValid = ref(false);
const commercial_id_valid = ref(false);
const Commercial_registration_number_valid = ref(false);
const phoneValidNum = ref(false);
const cityValid = ref(false);
const checkValid = ref(false);
const nameValid = ref(false);
const emailValid = ref(false);
// const imageValid = ref(false);
const activies = ref([]);
const allValid = ref();
const toast = useToast();
const visible = ref(false);
const terms = ref("")

/*************** Computed **************** */

/*************** Props **************** */

/*************** Methods **************** */
const handleMyImgsUpdate = (newImageUrl) => {
  image.value = newImageUrl;
};

const handleMyImgsUpdate2 = (newImageUrl) => {
  identity_image.value = newImageUrl;
};

const validateForm = () => {
  const checkBox = document.getElementById("checkBox");
  checkValid.value = !checkBox.checked;

  // Validate name
  nameValid.value = !name.value.trim();

  // Validate email
  emailValid.value = !email.value.trim() || !/\S+@\S+\.\S+/.test(email.value);

  // Validate image
  // imageValid.value = !image.value;
  // Validate image
  identity_image_valid.value = !identity_image.value;

  // Validate identity ID
  commercial_id_valid.value = !commercial_id.value;

  // Validate phone number
  const phoneNumber = phone.value.toString();
  phoneValidNum.value = !/^\d{9,10}$/.test(phoneNumber) || !phone.value;
  // Validate phone number
  const identityNum = commercial_id.value.toString();
  Commercial_registration_number_valid.value = !/^\d{16,25}$/.test(identityNum) || !commercial_id.value;

  // Validate city
  cityValid.value =
    selectedCity.value == null ||
    selectedCity.value == undefined ||
    selectedCity.value == "";

  // activityValid.value ==
  //   selectedActivity.value == {} ||
  //   selectedActivity.value == undefined ||
  //   selectedActivity.value == "";
  activityValid.value = !selectedActivity.value || Object.keys(selectedActivity.value).length === 0;
  // Determine overall form validity
  allValid.value = !(
    // imageValid.value ||
    nameValid.value ||
    emailValid.value ||
    phoneValidNum.value ||
    cityValid.value ||
    commercial_id_valid.value ||
    commercial_id_valid.value ||
    activityValid.value ||
    Commercial_registration_number_valid.value
  );

  console.log('All fields valid:', allValid.value);

  return allValid.value; // Return whether the form is valid
};


const client_sign_up = () => {
  code.value = selectedCountry.value.key.replace(/\+/g, "");
  if (!validateForm()) {
    console.log('Form validation failed');
    return;
  }
  const formData = new FormData(registerForm.value);
  formData.append("name", name.value);
  formData.append("phone", phone.value);
  formData.append("country_code", code.value);
  formData.append("email", email.value);
  formData.append("lang", localStorage.getItem("lang") || "ar");
  formData.append("city_id", selectedCity.value.id);
  formData.append("activity_id", selectedActivity.value.id);

  formData.append("commercial_id", commercial_id.value);



  axios
    .post("provider/sign-up", formData)
    .then((res) => {

      if (res.data.key == "success") {


        localStorage.setItem("phone", phone.value);
        localStorage.setItem("country_code", code.value);

        toast.add({
          severity: "success",
          detail: `${res.data.msg}`,
          life: 3000,
        });
        const store = useproviderStore();
        console.log(store.provider);
        useproviderStore().ProviderData(res.data.data);
        console.log(store.provider);
        navigateTo("/auth/otp");
      } else {
        toast.add({
          detail: `${res.data.msg}`,
          life: 3000,
          severity: "error",
        });
      }
    })
    .catch((err) => {
      toast.add({
        detail: `${err}`,
        life: 3000,
        severity: "error",
      });
    });
};
const get_activity = () => {
  axios.get('provider/activities').then((res) => {
    activies.value = res.data.data
  })
}

/*************** Mounted **************** */
onMounted(() => {
  useGlobalStore().get_terms();
  // useproviderStore().provider = '666666'
  // console.log(useproviderStore().provider);
  get_activity();
  useGlobalStore().getCities();
  setTimeout(() => {
    cities.value = useGlobalStore().cities;
    terms.value = useGlobalStore().terms;
  }, 2000)

})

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