<template>
    <transition>
        <shared-ui-space>
            <shared-ui-container>
                <provider-ui-main_title> الاشعارات</provider-ui-main_title>
                <provider-ui-container>
                    <div v-for="n in 5" :key="n">
                        <Skeleton v-if="loading" width="100%" height="5rem" class="mb-2"></Skeleton>
                    </div>

                    <div class="Wrap my-3 p-3" v-for="notification in data" :key="notification.id">
                        <div class="d-flex justify-content-between align-items-center">
                            <!-- Conditional rendering of NuxtLink -->
                            <NuxtLink
                                v-if="isNotificationType(notification.data.type) && notification.data.type !== 'admin_notify'"
                                :to="getNotificationLink(notification.data)" target="_blank"
                                class="image d-flex align-items-center column-gap-2 grow-1">
                                <img src="@/assets/imgs/logo_w_text.svg" alt="logo_w_text" class="logo_w_text">
                                <div class="grow-1">
                                    <div class="flex-between gap-10 flex-wrap mb-2 ">
                                        <h6 class="">{{ notification?.title }}</h6>
                                        <div class="time d-flex align-items-center gap-1 time">
                                            <font-awesome-icon :icon="['far', 'clock']" />
                                            <span class="f-10">{{ notification?.created_at }}</span>
                                        </div>
                                    </div>
                                    <p class="font-bold">
                                        {{ notification?.body }}
                                    </p>
                                </div>


                            </NuxtLink>

                            <!-- Plain div for admin_notify type -->
                            <div v-else-if="'admin_notify'" class="image d-flex align-items-center column-gap-2 grow-1">
                                <img src="@/assets/imgs/logo_w_text.svg" alt="logo_w_text" class="logo_w_text">
                                <div class="grow-1">
                                    <div class="flex-between gap-10 flex-wrap mb-2 ">
                                        <h6 class="">{{ notification?.title }}</h6>
                                        <div class="time d-flex align-items-center gap-1  m-end-5">
                                            <font-awesome-icon :icon="['far', 'clock']" />
                                            <span class="f-10">{{ notification?.created_at }}</span>
                                        </div>
                                    </div>
                                    <p class="font-bold">
                                        {{ notification?.body }}
                                    </p>
                                </div>
                                <div class="time d-flex align-items-center gap-1 m-end-5">
                                    <font-awesome-icon :icon="['far', 'clock']" />
                                    <span class="f-10">{{ notification?.created_at }}</span>
                                </div>
                            </div>

                            <div class="delete" @click="setID(notification.id)">
                                <div class="border-0 delete" type="button">
                                    <font-awesome-icon :icon="['fas', 'trash-can']" />
                                </div>
                            </div>
                        </div>
                    </div>
                    <div v-if="data.length === 0 && !loading">
                        <shared-no_data>لا يوجد اشعارات </shared-no_data>
                    </div>
                </provider-ui-container>
            </shared-ui-container>
        </shared-ui-space>
    </transition>
    <Dialog v-model:visible="showDelete" modal :style="{ width: '30rem' }" class="notifications_dialog">
        <div class="flex-center flex-column">
            <h5 class="mb-3"> هل تريد حذف هذا الاشعار؟</h5>
            <img src="../assets/imgs/warning-symbol.png" class="mb-3 dialog_img" />

        </div>
        <div class="d-flex gap-1 ">
            <Button @click="delNotification" class="btn btn-danger f-50">
                نعم
            </Button>
            <shared-ui-btn type="button" @click="showDelete = false" class="btn main_btn transparent rounded-2 f-50">
                رجوع </shared-ui-btn>
        </div>
    </Dialog>
    <Dialog v-model:visible="ConfirmsShowDelete" modal :style="{ width: '30rem' }" class="notifications_dialog">
        <div class="flex-center flex-column">
            <img src="../assets/imgs/done-deal.png" class="mb-3" />
            <h5 class="mb-3">{{ msg }}</h5>
        </div>
    </Dialog>
</template>
<script setup>
definePageMeta({
    middleware: 'provider'
});
const axios = useApi();
const msg = ref("");
const nId = ref("");
const loading = ref(false);
const data = ref([]);
const showDelete = ref(false);
const ConfirmsShowDelete = ref(false);
const token = ref("");
const getNotifications = async () => {
    loading.value = true;
    try {
        const res = await axios.get("notifications", {
            headers: {
                Authorization: `Bearer ${token.value}`,
            },
        });
        if (res.data.key === "success") {
            data.value = res.data.data.notifications.data;
            console.log(data.value);
        }
    } catch (error) {
        console.error("Error fetching notifications:", error);
    } finally {
        loading.value = false;
    }
};
const setID = (id) => {
    nId.value = id;
    showDelete.value = true;
};
const delNotification = async () => {
    try {
        const res = await axios.delete(`/delete-notification/${nId.value}`, {
            headers: {
                Authorization: `Bearer ${token.value}`,
            },
        });
        if (res.data.key === "success") {
            msg.value = res.data.msg;
            ConfirmsShowDelete.value = true;
            setTimeout(() => {
                ConfirmsShowDelete.value = false;
            }, 2000);
            showDelete.value = false;
            getNotifications(); // Refresh notifications after successful deletion
        } else {
            ConfirmsShowDelete.value = false;
            showDelete.value = true;
            msg.value = res.data.msg;
        }
    } catch (error) {
        console.error("Error deleting notification:", error);
        ConfirmsShowDelete.value = false;
        showDelete.value = true;
        msg.value = "An error occurred. Please try again.";
    }
};
const isNotificationType = (type) => {
    return [
        "new_order",
        "finish_order",
        "cancel_order",
        "pay_order",
        "refused_offer",
        "admin_notify",
        "update_status_order_ON_WAY",
        "update_status_order_ARRIVED",
        "update_status_order_IN_PROGRESS",
        "update_status_order_FINISHED",
        "order_complaint_processed",
        "rating_order"
    ].includes(type);
};

const getNotificationLink = (notification) => {
    const { type } = notification;
    console.log(type, data);
    if (!type.includes("admin_notify")) {
        return `orders/${notification.order_id}`;
    }
    return "#";
};
onMounted(() => {
    token.value = useproviderStore().token
    getNotifications();
});

</script>