<template>
  <transition name="fade" appear>
    <shared-ui-space>
      <shared-ui-container>
        <provider-ui-main_title>الطلبات </provider-ui-main_title>
        <provider-ui-tabs></provider-ui-tabs>
        <div v-if="loading" class="mt-3">
          <skeleton v-for="i in 7" :key="i" width="100%" height="2rem" class="mb-2"></skeleton>
        </div>
        <provider-orders-table :orders="data" v-else></provider-orders-table>
      </shared-ui-container>
    </shared-ui-space>
  </transition>
</template>
<script setup>
definePageMeta({
  middleware: 'provider'
});

const data = ref();
const axios = useApi();
const token = ref("")
const loading = ref(true)
const getOrders = async () => {
  await axios.get('provider/in-progress-orders', {
    headers: {
      Authorization: `Bearer ${token.value}`,
    },
  }).then((res) => {
    if (res.data.key === "success") {
      loading.value = false;
      data.value = res.data.data.in_progress_orders;
    }
    else if (res.data.key === "notApproved") {
      msg.value = res.data.msg
    }
  })
}
onMounted(() => {
  token.value = useproviderStore().token

  getOrders();
})
</script>
