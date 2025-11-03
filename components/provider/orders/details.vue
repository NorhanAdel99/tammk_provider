<template>
    <provider-ui-container class="mb-3" v-if="order">
        <div class="flex-between border-shape pb-3 mb-3 ">
            <h6 class="main_color2 font-bolder">
                تفاصيل الطلب
            </h6>
            <div  :class="[ 'type_shape', {success: order.statusText === 'تم التمويل'} , {gray : order.statusText === 'جاري الحصول على تمويل'} , {warning : order.statusText === 'ٌقيد المراجعه'} ]"> 
                {{ order.statusText }}
            </div>
        </div>
        <div class="row">
            <div class="col-lg-3 col-md-6 ">
                <div class="mb-3">
                    <span class="mb-1 d-block ">رقم الطلب </span>
                    <h6 class="main_color font-bolder f-13"> {{ order.order_num }}</h6>
                </div>
                <div class="mb-3">
                    <span class="mb-1 d-block"> طريقة السداد </span>
                    <h6 class="main_color font-bolder f-13"> {{ order.pay_type }}</h6>
                </div>
                <div class="mb-3">
                    <span class="mb-1 d-block">التزمات ماليه اخري </span>
                    <h6 class="main_color font-bolder f-13" v-if="order.other_commitments === 1"> يوجد</h6>
                    <h6 class="main_color font-bolder f-13" v-if="order.other_commitments === 0"> لا يوجد </h6>

                </div>
            </div>
            <div class="col-lg-3 col-md-6 ">
                <div class="mb-3">
                    <span class="mb-1 d-block"> المبلغ المطلوب</span>
                    <h6 class="main_color font-bolder f-13"> {{ order.amount }}</h6>
                </div>
                <div class="mb-3">
                    <span class="mb-1 d-block"> الدخل الشهري </span>
                    <h6 class="main_color font-bolder f-13"> {{ order.reason }}</h6>
                </div>
                <div class="mb-3">
                    <span class="mb-1 d-block"> حالة البيت </span>
                    <h6 class="main_color font-bolder f-13" v-if="order.home_status === 1"> 
                        ملك
                       </h6>
                       <h6 class="main_color font-bolder f-13" v-else> 
                        ايجار
                       </h6>
                </div>
            </div>
            <div class="col-lg-3 col-md-6">
                <div class="mb-3">
                    <span class="mb-1 d-block"> الغرض من التمويل </span>
                    <h6 class="main_color font-bolder f-13"> {{ order.reason }}</h6>
                </div>
                <div class="mb-3">
                    <span class="mb-1 d-block">مصدر الدخل </span>
                    <h6 class="main_color font-bolder f-13"> {{ order.salary_source }}</h6>
                </div>
                <div class="mb-3">
                    <span class="mb-1 d-block"> برامج الدعم الحكومي </span>
                    <h6 class="main_color font-bolder f-13"> {{ order.reason }}</h6>
                </div>
            </div>
            <div class="col-lg-3 col-md-6">
                <div class="mb-3">
                    <span class="mb-1 d-block"> مدة التمويل</span>
                    <h6 class="main_color font-bolder f-13"> {{ order.duration }}</h6>
                </div>
                <div class="mb-3">
                    <span class="mb-1 d-block"> مبلع الالتزامات الشهرية </span>
                    <h6 class="main_color font-bolder f-13"> {{ order.other_commitments_amount }}</h6>
                </div>
                <div class="mb-3">
                    <span class="mb-1 d-block">عدد أفراد الأسرة </span>
                    <h6 class="main_color font-bolder f-13"> {{ order.duration }}</h6>
                </div>
            </div>
            <div class="col-12">
                <span class="mb-1 d-block">تفاصيل نصية :</span>
                <h6 class="main_color font-bolder f-13"> {{ order.details }}</h6>
            </div>
        </div>


    </provider-ui-container>
    <provider-ui-container class="mb-3" v-if="order ">
        <h6 class="main_color2 font-bolder mb-3 pb-3 border-shape">
            تفاصيل جهة العمل
        </h6>
        <div class="w-75 flex-between flex-wrap ">
            <div class="mb-3" >
                <span class="mb-1 d-block ">أسم جهة العمل </span>
                <h6 class="main_color font-bolder f-13"> {{ order.work_name }}</h6>
            </div>
            <div class="mb-3" >
                <span class="mb-1 d-block ">مكان العمل </span>
                <h6 class="main_color font-bolder f-13"> {{ order.work_location }}</h6>
            </div>
            <div class="mb-3" >
                <span class="mb-1 d-block "> هل انت علي رأس عمل ؟ </span>
                <h6 class="main_color font-bolder f-13"> {{ order.current_work }}</h6>
            </div>
        </div>
    </provider-ui-container>
    <provider-ui-container class="mb-3" v-if="order">
        <h6 class="main_color2 font-bolder mb-3 pb-3 border-shape">
            الملفات المرفقه
        </h6>
        <div class="w-50 flex-between">
            <div class="mb-3">
                <span class="mb-1 d-block "> ملف تعريف الراتب </span>
                <a :href="order.salary_file" target="_blank" class="d-flex">
                    <img src="../../../assets/imgs/pdf.svg" alt="pdf" class="pdf">
                </a>
            </div>
            <div class="mb-3">
                <span class="mb-1 d-block ">ملف كشف الحساب</span>
                <a :href="order.account_statement" target="_blank" class="d-flex">
                    <img src="../../../assets/imgs/pdf.svg" alt="" class="pdf">
                </a>
            </div>
        </div>
    </provider-ui-container>

    <!--  -->
    <div class="d-flex gap-1"  v-if="order && order.statusText ==  'قيد المراجعة من الممول '">
        <shared-ui-btn mode="btn main_btn " @click="acceptOrder">
            قبول
        </shared-ui-btn>
        <button type="button" class="btn btn-danger" @click="refuseOrders">
            رفض
        </button>
    </div>
    <div class="d-flex gap-1" v-if="order && order.statusText == 'جاري الحصول على تمويل'">
        <shared-ui-btn mode="btn main_btn " @click="updateStatus">
            تم التمويل
        </shared-ui-btn>

    </div>
    <Dialog v-model:visible="visible" modal header="سبب الألغاء" :style="{ width: '50vw' }"
        :breakpoints="{ '1199px': '75vw', '575px': '90vw' }">
        <shared-inputs-main textarea v-model="reason">
            سبب الألغاء
        </shared-inputs-main>
        <div class="flex-center">
            <shared-ui-btn mode="btn main_btn xlg" @click="certainRefused">
                تأكيد
            </shared-ui-btn>
        </div>
    </Dialog>
</template>

<script setup>
const emit = defineEmits(['orderAccepted']);
const axios = useApi()
const toast = useToast();
const reason = ref("")
const token = ref("")
const props = defineProps({
    order: {
        type: Object, // Change this to Object
        required: true, // Make it required if you expect it to always be passed
    },
});
const route = useRoute()
const visible = ref(false);
const refuseOrders = () => {
    visible.value = true;

}
const certainRefused = () => {
    axios.post(`provider/refuse-order/${route.params.id}?_method=put`, { cancel_reason: reason.value }, {
        headers: {
            Authorization: `Bearer ${token.value}`,
        },
    })
        .then((res) => {
            if (res.data.key === "success") {
                toast.add({
                    severity: "success",
                    detail: `${res.data.msg}`,
                    life: 2000,
                });
                visible.value = false
                navigateTo('/orders/new')
            } else {
                toast.add({
                    severity: "error",
                    detail: `${res.data.msg}`,
                    life: 2000,
                });
            }
        })
        .catch((error) => {
            toast.add({
                severity: "error",
                detail: `${error}`,
                life: 2000,
            });
        })
}
const acceptOrder = () => {
    axios.post(`provider/accept-order/${route.params.id}?_method=put`,'', {
        headers: {
            Authorization: `Bearer ${token.value}`,
        },
    })
        .then((res) => {
            if (res.data.key === "success") {
                toast.add({
                    severity: "success",
                    detail: `${res.data.msg}`,
                    life: 2000,
                });
                emit('orderAccepted'); 
            } else {
                toast.add({
                    severity: "error",
                    detail: `${res.data.msg}`,
                    life: 2000,
                });
            }
        })
        .catch((error) => {
            toast.add({
                severity: "error",
                detail: `${error}`,
                life: 2000,
            });
        })
}
const updateStatus = () => {
    axios.post(`provider/update-order-status/${route.params.id}?_method=put`,'',  {
        headers: {
            Authorization: `Bearer ${token.value}`,
        },
    })
        .then((res) => {
            if (res.data.key === "success") {
                toast.add({
                    severity: "success",
                    detail: `${res.data.msg}`,
                    life: 2000,
                });
                emit('orderAccepted'); 
            } else {
                toast.add({
                    severity: "error",
                    detail: `${res.data.msg}`,
                    life: 2000,
                });
            }
        })
        .catch((error) => {
            toast.add({
                severity: "error",
                detail: `${error}`,
                life: 2000,
            });
        })
}
onMounted(() => {
    token.value = useproviderStore().token
})

</script>