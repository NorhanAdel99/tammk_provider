<template>
  <transition name="fade" appear>
    <shared-ui-space>
      <shared-ui-container>
        <provider-ui-main_title>الطلبات</provider-ui-main_title>
        <provider-orders-details :order="order" @orderAccepted="getOrder"></provider-orders-details>
      </shared-ui-container>
    </shared-ui-space>
  </transition>
</template>

<script setup>
definePageMeta({
  middleware: 'provider'
});

const order = ref();
const axios = useApi();
const token = ref("")
const route = useRoute();

const getOrder = async () => {
  try {
    const res = await axios.get(`provider/order-details/${route.params.id}`, {
      headers: {
        Authorization: `Bearer ${token.value}`,
      },
    });
    
    if (res.data.key === "success") {
      order.value = res.data.data;
    } else if (res.data.key === "notApproved") {
    }
  } catch (error) {
    console.error(error);
  }
};

onMounted(() => {
  token.value = useproviderStore().token
  getOrder();
});
</script>
