<template>
    <div 
        :class="[{ 'justify-content-start': dashboard }, 'row', { 'justify-content-center': !dashboard },]">
        <div :class="[{ 'col-md-6': dashboard },{'col-lg-5': !dashboard },  { 'col-md-10': !dashboard }]">
            <slot></slot>
        </div>
    </div>
</template>
<script setup>
defineProps({
    dashboard: {
        type: Boolean,
        default: false
    }
})
</script>