<template>
    <h6 class="main_color mb-3 font-bolder"> طلبات تم تمويلها</h6>
    <p class="mb-3 main_color_2"> ظهور اخر الطلبات التي تم تمويلها </p>
     <provider-ui-container class="fixed_height flex-center p-3">
       <span> ليس لديك أي مستخدمين </span>
     </provider-ui-container>
 </template>
 <script setup>
 const loading = ref(true);
 
 /*************** DATA **************** */
 
 /*************** Computed **************** */
 
 /*************** Props **************** */
 
 /*************** Methods **************** */
 const loadingDuration = async () => {
    setTimeout(() => {
        loading.value = false
    }, 3000)
 }
 /*************** Mounted **************** */
 onMounted(() => {
    loadingDuration();
 })
 </script>