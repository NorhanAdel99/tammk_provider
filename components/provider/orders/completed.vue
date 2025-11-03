<template>
   <h6 class="main_color mb-3 font-bolder"> طلبات تم تمويلها</h6>
   <p class="mb-3 main_color_2"> ظهور اخر الطلبات التي تم تمويلها </p>
    <provider-ui-container class="fixed_height mb-3">
        <div v-if="loading">
            <Skeleton v-for="i in 4" :key="i" width="100%" height="5rem" class="mb-3"></Skeleton>

        </div>
        <shared-no_data v-if="No_data">
            لا يوجد طلبات تم تمويلها
        </shared-no_data>
        <NuxtLink v-for="order in orders" :key="order.id" :to="`/orders/${order.id}`"
            class="financing_orders_box main_2 mb-3">
            <div class="flex-between">
                <div class="font-bolder f-14">
                    <span> {{ $t("order_number") }} {{ order.order_num
                        }}</span>
                </div>
                <div class="type_shape">
                    {{ order.typeText
                    }}
                </div>
            </div>
            <div class="contain-details ">
                <p class="content">
                    <font-awesome-icon :icon="['fas', 'sack-dollar']" class="m-end-5" />
                    <span class="main_color"> {{ order.amount }}</span>
                    <span class="main_color"> ريال سعودي</span>
                </p>
                <p class="content">
                    <font-awesome-icon :icon="['fas', 'calendar-days']" class="m-end-5" />
                    <span class="main_color"> {{ order.duration }}</span>
                    <span class="main_color"> سنوات</span>
                </p>
                <p class="content">
                    <font-awesome-icon :icon="['fas', 'calendar-days']" class="m-end-5" />

                    <span class="main_color"> {{ order.pay_type }} </span>
                </p>
                <p class="content">
                    <font-awesome-icon :icon="['fas', 'clipboard-list']" class="m-end-5" />

                    <!-- <div v-if='order.statusText === "قيد المراجعة من الممول"'>
                                            yes
                                        </div> -->
                    <span :class='{
                        "yellow_status": order.statusText === ""
                    }'> {{ order.statusText }}</span>
                </p>
            </div>
        </NuxtLink>
    </provider-ui-container>
</template>
<script setup>
const axios = useApi();
const orders = ref([]);
const loading = ref(true);
const token = ref()
const No_data = ref(false)
/*************** DATA **************** */

/*************** Computed **************** */

/*************** Props **************** */

/*************** Methods **************** */
const getNewOrders = async () => {
    try {
        const res = await axios.get("provider/completed-orders", {
            headers: {
                Authorization:`Bearer ${token.value}`,
            }
        });
        orders.value = res.data.data.completed_orders;
        if(orders.value.length === 0){
          No_data.value = true
        }
        loading.value = false;
    } catch (error) {
        loading.value = false;
    }
}
/*************** Mounted **************** */
onMounted(() => {
    token.value = useproviderStore().token

    getNewOrders();
})
</script>