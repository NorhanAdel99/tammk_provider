<template>
    <div class="social-icons">
        <a :href="social.link" target="_blank" class="social-icon translateY" v-for="social in socials" :key="social">
            <img :src="social.icon" class="ic" :alt="social.name">
        </a>
    </div>
</template>

<script setup>
/*************** Plugins **************** */

import { useGlobalStore } from '~/stores/global';
const globalStore = useGlobalStore();
const { socials } = storeToRefs(globalStore);

/*************** DATA **************** */

/*************** Computed **************** */

/*************** Props **************** */

/*************** Methods **************** */

/*************** Mounted **************** */
</script>

<style lang="scss" scoped>

</style>