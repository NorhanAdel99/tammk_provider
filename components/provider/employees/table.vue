<template>

  <div class="main-table">
    <DataTable :filters="filters" :filterMode="filterMode.value" :value="employees" :paginator="true" :rows="5"
      sortMode="multiple" removableSort
      paginatorTemplate="CurrentPageReport FirstPageLink PrevPageLink PageLinks NextPageLink LastPageLink RowsPerPageDropdown"
      responsiveLayout="scroll" tableStyle="min-width: 50rem">
      <template #header>
        <div class="flex-end gap-2">
          <IconField class="position-relative">

            <InputText v-model="filters.global.value" placeholder="كلمات مفتاحية" />
            <InputIcon class="pi pi-search main_color2" />
          </IconField>
          <shared-ui-btn link to="/employees/add" mode="btn main_btn">اضافة مستخدم</shared-ui-btn>

        </div>
      </template>
      <Column header="رقم">
        <template #body="slotProps">
          {{ slotProps.index + 1 }}
        </template>
      </Column>
      <Column field="name" sortable header="اسم المستخدم"></Column>
      <Column field="phone" sortable header="رقم الجوال"></Column>
      <Column header="الصلاحيات">
        <template #body="{ data }">
          <span v-if="data.permissions && data.permissions.length">
            {{ data.permissions.join(', ') }}
          </span>
          <span v-else>لا توجد صلاحيات</span>
        </template>
      </Column>
      <Column field="actions" header="">
        <template #body="{ data }">
          <NuxtLink :to="`/employees/${data.id}`" class="Btn_table">
            <font-awesome-icon :icon="['fas', 'ellipsis']" />
          </NuxtLink>
        </template>
      </Column>
    </DataTable>
  </div>
</template>

<script setup>
import { ref, onMounted } from 'vue';

const props = defineProps({
  employees: {
    type: Array,
    default: () => []
  }
});

const filters = ref({
  global: { value: '', matchMode: 'contains' }
});

const filterMode = ref({ label: 'Lenient', value: 'lenient' });

onMounted(() => {
  if (props.employees.length === 0) {
  }
});
</script>