<template>
  <Transition>
      <div>
          <provider-layout-aside />

          <div id="main" :class="{ active: isMenuActive }">
              <provider-layout-header />
                  <shared-ui-container>
                      <NuxtPage />
                  </shared-ui-container>
          </div>
      </div>

  </Transition>
</template>

<script setup>

const isMenuActive = ref(false);

function toggleSideMenu() {
  isMenuActive.value = !isMenuActive.value;
}

// Provide the state and method to child components
provide('isMenuActive', isMenuActive);
provide('toggleSideMenu', toggleSideMenu);
</script>

<style scoped>

#main.active .side_menu {
  transform: translateX(0);
}
</style>