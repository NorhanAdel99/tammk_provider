<template>
    <transition>
        <shared-ui-space>
            <shared-ui-container>
                <div class="row flex-wrap-reverse align-items-center">
                    <div class="col-lg-4 ">
                        <img src="@/assets/imgs/a_about_us.png" class="aboutUsImg" />
                        <!-- <img :src="about_us.image" class="aboutUsImg" /> -->

                    </div>
                    <div class="col-lg-8 " v-if="loading">
                        <Skeleton width="7rem" height="2rem" class="mb-3 rounded-4"></Skeleton>
                        <Skeleton width="15rem" height="2rem" class="mb-3 rounded-4"></Skeleton>

                        <Skeleton width="100%" height="1rem" v-for="i in 6" :key="i" class="mb-2"></Skeleton>

                        <Skeleton width="7rem" height="2rem" class="mb-3 rounded-2"></Skeleton>
                    </div>
                    <div class="col-lg-8 " v-else>
                        <shared-ui-title>
                            <template v-slot:title>{{ title }}</template>
                            <template v-slot:sub_title>{{ $t("tmoylkEasy") }}</template>
                        </shared-ui-title>
                        <p class="about_us_p mb-3"> {{ about_us }}</p>
                        <shared-ui-btn v-if="home" mode="btn main_btn" @click="$router.push('site/about_us')">{{
                            $t("show_more")
                        }}</shared-ui-btn>
                    </div>
                </div>

            </shared-ui-container>
        </shared-ui-space>
    </transition>
</template>
<script setup>
/*************** DATA **************** */
const about_us = ref("");
const axios = useApi();
const loading = ref(true);
const title = ref("")
const props = defineProps({
    provider: {
        type: Boolean,
        default: false
    },
    home: {
        type: Boolean,
        default: false
    }
});
/*************** Computed **************** */

/*************** Props **************** */

/*************** Methods **************** */
const getAboutUs = () => {
    const endpoint = props.provider ? "provider/who-us" : "user/who-us";

    axios.get(endpoint)
        .then(res => {
            if (res.data.key === "success") {
                loading.value = false;
                about_us.value = res.data.data.content;
                title.value = res.data.data.title;
            }
        })
        .catch(error => {
            console.error("Failed to fetch data:", error);
            loading.value = false; // Consider handling error state appropriately
        });
}

/*************** Mounted **************** */
onMounted(() => {
    getAboutUs();
})
</script>
<style scoped>
.imgg {
    position: absolute;
    width: 440px;
    z-index: -1;
    right: 50%;
    transform: translateX(-50%);
}
</style>