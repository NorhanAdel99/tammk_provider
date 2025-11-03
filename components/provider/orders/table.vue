<template>

  <div class="main-table ">
    <DataTable :value="orders" :paginator="true" :rows="5"   sortMode="multiple" removableSort
      paginatorTemplate="CurrentPageReport FirstPageLink PrevPageLink PageLinks NextPageLink LastPageLink RowsPerPageDropdown"
      responsiveLayout="scroll" tableStyle="min-width: 50rem">
      <Column header="رقم">
        <template #body="slotProps">
          {{ slotProps.index + 1 }}
        </template>
      </Column>
      <!-- <Column field="order_number" sortable header="رقم"></Column> -->
      <Column field="order_num" sortable header="رقم الطلب"></Column>
      <Column field="amount" sortable header=" مبلغ التمويل "></Column>
      <Column field="duration" sortable header="مدة التمويل"></Column>
      <Column field="typeText" sortable header="نوع الطلب" class="main_color2"></Column>
      <Column field="actions" header="">
        <template #body="{ data }">
          <NuxtLink :to="`/orders/${data.id}`" class="Btn_table">
            <font-awesome-icon :icon="['fas', 'ellipsis']" />
          </NuxtLink>
        </template>
      </Column>
    </DataTable>
  </div>

</template>

<script setup>
const props = defineProps({
  orders: {
    type: Array,
    default: []
  }
})
</script>

