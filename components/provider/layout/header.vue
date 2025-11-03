<template>
  <transition>
    <header class="dashboard_topper bg-wh p-20">
      <div class="container-fluid">
        <div class="flex-between">
          <img src="../../../assets/provider_imgs/toggle_Side.png" alt="toggleSide" class="toggle_side_menu"
            loading="lazy" @click="toggleSideMenu" />
          <NuxtLink to="/notifications" class="position-relative">
            <img src="@/assets/imgs/bell.svg" alt="" class="notificationIcon" />
            <div v-if="Count > 0">
              <Badge :value="Count" severity="danger" class="icon_count">
              </Badge>
            </div>
          </NuxtLink>
        </div>
      </div>
    </header>
  </transition>
</template>

<script setup>
import { inject } from 'vue';
const route = useRoute();
const toggleSideMenu = inject('toggleSideMenu');
const Count = computed(() => {
  if (process.client) {
    return useproviderStore().isCount;
  }
});
watch(() => route.path, (newPath, oldPath) => {
  useproviderStore().GetCount()

});
onMounted(() => {
  useproviderStore().GetCount()
})
</script>