<template>
    <div class="s-space" :class="mode">
        <slot></slot>
    </div>
</template>
<script setup>
const props = defineProps({
    mode:{
        type: String,
        required: false,
        default: false
    }
})
</script>