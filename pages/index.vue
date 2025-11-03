<template>
    <div class="s-space">
        <h6 class="main)color mb-2 font-bolder">{{ $t("dashboard") }}</h6>
        <p class="main-color-3  ">
            <span> {{ $t("welcome") }}</span>
            <span> {{ name }} </span>
        </p>
        <p v-if="provider &&provider.have_parent">
            هذا المستخدم تابع للممول 
            <span class="main_color"> {{ provider.parent_name }} </span>
        </p>
        <div class="row" v-if="loading">
            <div class="col-lg-4 col-md-6 " v-for="i in 3" :key="i">
                <Skeleton width="100%" height="5rem" class="mb-3"></Skeleton>
            </div>
        </div>

        <div class="row  my-4" v-if="orders_permission && !loading">

            <div class="col-lg-4 col-md-6 ">
                <NuxtLink class="reservation_box bg-main" @click="got_to_orders('new')">
                    <div>
                        <h4 class="mb-1">{{ newOrdersCount }}</h4>
                        <p class="f-11"> طلبات جديدة </p>
                    </div>

                    <img src="/assets/provider_imgs/Frame1.png" alt="frame1" class="box_frame" loading="lazy">
                </NuxtLink>
            </div>
            <div class="col-lg-4 col-md-6 ">
                <NuxtLink class="reservation_box  bg-main-3" @click="got_to_orders('inprogress')">
                    <div>
                        <h4 class="mb-1">{{ inProgressOrderssCount }}</h4>
                        <p class="f-11">قيد التمويل </p>
                    </div>
                    <img src="/assets/provider_imgs/Frame2.png" alt="frame2" class="box_frame" loading="lazy">
                </NuxtLink>
            </div>

            <div class="col-lg-4 col-md-6 ">
                <NuxtLink class="reservation_box bg-main" @click="got_to_orders('completed')">
                    <div>
                        <h4 class="mb-1">{{ completeOrdersCount }}</h4>
                        <p class="f-11"> تم التمويل </p>
                    </div>
                    <img src="/assets/provider_imgs/Frame3.png" alt="frame4" class="box_frame" loading="lazy">
                </NuxtLink>
            </div>
        </div>

        <div class="row" v-if="!loading">

            <div class="col-md-6">
                <provider-orders-new v-if="orders_permission" />
            </div>
            <div class="col-md-6">
                <provider-orders-completed v-if="orders_permission" />
                <provider-employees-add_card v-if="add_employee_permission"></provider-employees-add_card>
            </div>
        </div>
        <div v-if="!loading">
            <shared_no_data v-if="!orders_permission || !add_employee_permission ">
              <div>
                <span> لا يوجد صلاحيات للمستخدم الحالي علي</span>
                <span v-if="!orders_permission"> الطلبات</span>
                <span v-if="!orders_permission && !add_employee_permission"> و </span>
                <span v-if="!add_employee_permission"> المستخدمين</span>
              </div>
            </shared_no_data>
        </div>

    </div>
</template>

<script setup>
const newOrdersCount = ref('')
const completeOrdersCount = ref('')
const inProgressOrderssCount = ref('')
const token = ref()
const name = ref('')
const axios = useApi()
const provider = ref()
const loading = ref(true)
const toast = useToast();
const orders_permission = ref("")
const add_employee_permission = ref("")
const contact_us_permission = ref("")

definePageMeta({
    middleware: "provider"
})
const getNewOrders = async () => {
    try {
        const res = await axios.get("provider/new-orders", {
            headers: {
                Authorization: `Bearer ${token.value}`,
            }
        });
        newOrdersCount.value = res.data.data.new_orders.length;
        // if (orders.value.length === 0) {
        //     No_data.value = true
        // }
        loading.value = false;
    } catch (error) {
        loading.value = false;
    }
}
const inProgressrderss = async () => {
    await axios.get('provider/in-progress-orders', {
        headers: {
            Authorization: `Bearer ${token.value}`,
        },
    }).then((res) => {
        if (res.data.key === "success") {
            inProgressOrderssCount.value = res.data.data.in_progress_orders.length;
            loading.value = false;
        }
        else if (res.data.key === "notApproved") {
            msg.value = res.data.msg
        }
    })

}
const got_to_orders = (type) => {
    if (provider.value?.orders_permission) {
        useRouter().push({ path: `/orders/${type}` })
    } else {
        toast.add({
            severity: "error",
            detail: 'لا يوجد لديك صلاحية الطلبات',
            life: 2000,
        });
    }
}
const getcompleteOrders = async () => {
    try {
        const res = await axios.get("provider/completed-orders", {
            headers: {
                Authorization: `Bearer ${token.value}`,
            }
        });
        loading.value = false;

        completeOrdersCount.value = res.data.data.completed_orders.length;
       
    } catch (error) {
    }
}
onBeforeMount(() => {
    name.value = useproviderStore().provider.name
    token.value = useproviderStore().token
    // have_parent.value = useproviderStore().have_parent

    provider.value = useproviderStore().provider
    console.log(provider.value.token)
    getcompleteOrders()
    inProgressrderss()
    getNewOrders()
    setTimeout(() => {
        console.log(completeOrdersCount.value, newOrdersCount.value)

    }, 3000)
    if (provider.value.have_parent) {
        orders_permission.value = provider.value.orders_permission
        add_employee_permission.value = provider.value.add_employee_permission
    } else {
        orders_permission.value = true
        add_employee_permission.value = true

    }
    console.log(orders_permission.value, add_employee_permission.value, contact_us_permission.value, provider.value.parent_id)
})

</script>
<style>
body {
    background: #f8f8ff;
}
</style>