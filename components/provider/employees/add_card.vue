<template>
    <h6 class="main_color mb-3 font-bolder">المستخدمون  </h6>
    <p class="mb-3 main_color_2"> ظهور اخر المستخدمين المضافين خلالك  </p>
        <provider-ui-container 
            class=" main_2 mb-3 f-h text-center" >
            <font-awesome-icon :icon="['fas', 'address-card']" class="fs-50 text-muted mb-2 address" />
            <div >
                <span> ليس لديك اي مستخدمين في اللوحة </span>
                <NuxtLink to="/employees/add" class="main_color2">أضف الان  </NuxtLink>
            </div>
        </provider-ui-container>
</template>
<script setup>
const axios = useApi();
const orders = ref([]);
const loading = ref(true);
const token = ref("")
const No_data = ref(false)
/*************** DATA **************** */

/*************** Computed **************** */

/*************** Props **************** */

/*************** Methods **************** */

/*************** Mounted **************** */
onMounted(() => {
    token.value = useproviderStore().token
})
</script>
<style scoped>
.f-h{
    height: fit-content !important;
}
.address{
    width: 40px !important;
    height: 40px !important;
    margin: auto;
    display: block;
}
</style>