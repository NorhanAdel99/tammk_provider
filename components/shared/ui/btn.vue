<template>
  <button v-if="!link" :class="mode">
    <div><span><slot></slot></span><span><slot></slot></span></div>
  </button>
  <NuxtLink :class="mode" :to="to" v-else>
    <div><span><slot></slot></span><span><slot></slot></span></div>
  </NuxtLink>

  <!-- <shared_ui_btn
    mode=" main_btn md"
    link
    to="/site/auth/login"
    v-if="!loggedIn"
  >
    {{ $t("logIn") }}</shared_ui_btn
  >
  -->
</template>
<script>
export default {
  props: {
    mode: {
      type: String,
      required: false,
      default: "",
    },
    to: {
      type: String,
      require: false,
      default: "/",
    },
    link: {
      type: Boolean,
      required: false,
      default: false,
    },
    type: {
      type: String,
      required: false,
      default: "button",
    },
  },
};
</script>
