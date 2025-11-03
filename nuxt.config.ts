export default defineNuxtConfig({
  app: {
    // pageTransition: {
    //   name: "page",
    //   mode: "out-in",
    // },
    head: {
      title: "تمك",
      htmlAttrs: {
        lang: "ar",
      },
      meta: [
      ],
      link: [{ rel: "icon", type: "image/x-icon", href: "/logo.svg" } , 
        {rel:"stylesheet", href:"https://cdnjs.cloudflare.com/ajax/libs/animate.css/4.1.1/animate.min.css"},
        ,{rel:"stylesheet", href:"https://cdnjs.cloudflare.com/ajax/libs/font-awesome/4.7.0/css/font-awesome.min.css"}],
     
    },
  },
  
 
  css: [
    "@fortawesome/fontawesome-svg-core/styles.css",
    "bootstrap/dist/css/bootstrap.rtl.css",
    "primevue/resources/themes/lara-light-green/theme.css",
    "primeicons/primeicons.css",
    "/node_modules/primeflex/primeflex.css",
    "~/assets/sass/main.scss",
    "~/assets/sass/provider.scss"

  ],

  build: {
    transpile: [
      "@fortawesome/vue-fontawesome",
      "@fortawesome/fontawesome-svg-core",
      "@fortawesome/free-solid-svg-icons",
      "@fortawesome/free-regular-svg-icons",
      "@fortawesome/free-brands-svg-icons" 
    ],
  },
  // plugins: ['~/plugins/vue3-carousel'],
  modules: [
    "nuxt-primevue",
    "@pinia/nuxt",
    '@nuxtjs/i18n',
    "@pinia-plugin-persistedstate/nuxt"
  ],
  router: {
    middleware: ['redirectRoot'],
  },
  devtools: { enabled: false },
});
