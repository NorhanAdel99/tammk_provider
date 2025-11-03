<template>
  <transition name="fade" appear>
    <provider-layout-auth>
      <shared-ui-authTitle>
        <template v-slot:main_title>{{ $t("verficationCode") }}</template>
        <template v-slot:sub_title>{{ $t("please_send_vc") }}</template>
      </shared-ui-authTitle>
      <!-- Replace the placeholder text with meaningful content or remove this div if not needed -->

      <form @submit.prevent="activation">
        <shared-inputs-main mode="form-control" :placeholder="$t('enterVerificationCode')" v-model="code" type="number">
          {{ $t("verficationCode") }}</shared-inputs-main>
        <div class="flex-center">
          <shared-ui-btn :type="'submit'" mode="btn main_btn xlg m-auto mb-3">تأكد</shared-ui-btn>
        </div>
        <div class="d-flex align-items-center justify-content-center gap-2 w-100">
          <div class="text-center d-block main_color dontRecivecode">
            {{ $t("Didnot_you_receive_a_code") }}
          </div>

          <div class="text-center" v-if="timerRunning">
            {{ timer }} {{ $t("seconds") }}
          </div>
          <button type="button" class="resendCodeBtn" :disabled="disabledBtn" @click="resendCode">
            {{ $t("Resend") }}
          </button>
        </div>
      </form>
    </provider-layout-auth>
  </transition>
</template>

  <script setup>
  definePageMeta({
    layout: "false"
  });
  /*************** import **************** */
  // import img from "../../../../assets/imgs/saudi.png";
  /*************** DATA **************** */

  // import { useAuthStore } from "~/store/auth";

  const timer = ref(60);
  const timerRunning = ref(false);
  const disabledBtn = ref(false);
  const code = ref("");
  const phone = ref("");
  const countryCode = ref("");
  const axios = useApi();
  const toast = useToast();

  /*************** Computed **************** */

  /*************** Props **************** */

  /*************** Methods **************** */
  const startCounter = () => {
    timerRunning.value = true;
    disabledBtn.value = true;
    const interval = setInterval(() => {
      timer.value--;
      if (timer.value === 0) {
        clearInterval(interval);
        timerRunning.value = false;
        disabledBtn.value = false;
        
      }
    }, 1000);
  };
  const resendCode = () => {
    disabledBtn.value = false;
    axios
      .get(`provider/resend-code?country_code=${countryCode.value}&phone=${phone.value}`)
      .then((res) => {
        if (res.data.key == "success") {
          // clearInput();
          toast.add({
            detail: `${res.data.msg}`,
            life: 3000,
            severity: "success",
          });
          timer.value = 60;
          startCounter();
        } else {
          toast.add({
            severity: "error",
            detail: `${res.data.msg}`,
            life: 3000,
          });
        }
      })
      .catch((err) => {
        toast.add({ severity: "error", detail: `${err}`, life: 3000 });
      });
  };

/*************  ✨ Codeium Command ⭐  *************/
/******  3541f0ef-7d43-4ed5-84d9-1451035f7412  *******/
  const activation = () => {
    try {
      useproviderStore().otp({
        code: code.value,
      });
    } catch (error) {
      console.error("Login error:", error);
    }
  };
  /*************** Mounted **************** */
  onMounted(() => {
    countryCode.value = useproviderStore().provider.country_code;
    phone.value = useproviderStore().provider.phone;
    console.log(countryCode.value, phone.value);

    startCounter();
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