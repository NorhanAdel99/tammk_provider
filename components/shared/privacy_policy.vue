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
        <p class="about_us_p" v-html="privacy_policy"></p>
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
const privacy_policy = ref("");
const axios = useApi();
const loading = ref(true);
const title = ref("")
/*************** Computed **************** */

/*************** Props **************** */

/*************** Methods **************** */

const get_privacy_policy = () => {
    const endpoint = props.provider ? "provider/privacy" : "user/privacy";
    axios.get(endpoint)
        .then((res) => {
            if (res.data.key == "success") {
                loading.value = false
                privacy_policy.value = res.data.data.content
                title.value = res.data.data.title
            }
        })
}
/*************** Mounted **************** */
onMounted(() => {
    get_privacy_policy();
})
</script>
<style lang="scss">
.imgg {
    position: absolute;
    width: 440px;
    z-index: -1;
    right: 50%;
    transform: translateX(-50%);
}

.about_us_p h3 {
    font-size: 16px !important;
    margin-bottom: 1rem !important;
    font-weight: bold !important;
}

.about_us_p p {
    margin-bottom: 1rem;

}

.about_us_p {
    ul {
        margin-bottom: 1rem;
        display: flex;
        gap: 10px;
        flex-direction: column;
    }
}
</style>