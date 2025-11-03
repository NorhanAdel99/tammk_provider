<template>
    <div v-if="loading">
        <Skeleton width="7rem" height="2rem" class="mb-3 rounded-4"></Skeleton>
        <Skeleton width="15rem" height="2rem" class="mb-3 rounded-4"></Skeleton>

        <Skeleton width="100%" height="1rem" v-for="i in 6" :key="i" class="mb-2"></Skeleton>
    </div>
    <div v-else>
        <shared-ui-title>
            <template v-slot:title>{{ title }}</template>
            <template v-slot:sub_title>{{ $t("tmoylkEasy") }}</template>
        </shared-ui-title>
        <div class="about_us_p" v-html="terms"></div>
    </div>
</template>
<script setup>
const props = defineProps({
    provider: {
        type: Boolean,
        default: false
    }
});
/*************** DATA **************** */
const terms = ref("");
const axios = useApi();
const loading = ref(true);
const title = ref("")
/*************** Computed **************** */

/*************** Props **************** */

/*************** Methods **************** */
const get_terms = () => {
    const endpoint = props.provider ? "provider/terms" : "user/terms";
    axios.get(endpoint)
        .then((res) => {
            if (res.data.key == "success") {
                loading.value = false
                terms.value = res.data.data.content
                title.value = res.data.data.title
            }
        })
}
/*************** Mounted **************** */
onMounted(() => {
    get_terms();
})
</script>
<style >
.imgg {
    position: absolute;
    width: 440px;
    z-index: -1;
    right: 50%;
    transform: translateX(-50%);
}
.about_us_p h3{
    font-size: 16px !important;
    margin-bottom:1rem !important;
    font-weight: bold !important;
}
.about_us_p p{
    margin-bottom:1rem ;

}
</style>