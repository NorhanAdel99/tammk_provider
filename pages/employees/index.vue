<template>
    <transition name="fade" appear>
        <shared-ui-space>
            <shared-ui-container>
                <provider-ui-main_title> المستخدمون والصلاحيات </provider-ui-main_title>

                <div v-if="loading" class="mt-3">
                    <skeleton v-for="i in 7" :key="i" width="100%" height="2rem" class="mb-2"></skeleton>
                </div>
                <provider-employees-table :employees="employees" v-else></provider-employees-table>
            </shared-ui-container>
        </shared-ui-space>
    </transition>
</template>
<script setup>
definePageMeta({
    middleware: 'provider'
});

const employees = ref();
const axios = useApi();
const token = ref()
const customers = ref();
const pagination = ref();
const per_page = ref();
const total_items = ref();
const current_page = ref(1);
const loading = ref(true)

const firstRow = ref(0);// Current page number
const onPaginate = async (event) => {
    firstRow.value = event.first; // Update starting row
    current_page.value = event.page + 1; // PrimeVue paginator starts from 0, so we need to add 1 to get the correct page
    await GetHome(); // Fetch data for the new page
};
const getEmployees = async () => {
    // loading.value = true;
    await axios.get('provider/employees', {
        headers: {
            Authorization: `Bearer ${token.value}`,
        },
    }).then((res) => {
        if (res.data.key === "success") {
            loading.value = false
            employees.value = res.data.data.employees;

            //   pagination.value = res.data.data.pagination;
            //   per_page.value = pagination.value.per_page;
            //   total_items.value = pagination.value.total_items;
            //   current_page.value = page;

        }
        else if (res.data.key === "notApproved") {
            msg.value = res.data.msg
        }
    })
    // loading.value = false;

}
onMounted(() => {
    token.value = useproviderStore().token
    getEmployees();
})
</script>