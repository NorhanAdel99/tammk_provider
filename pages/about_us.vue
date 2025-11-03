<template>
    <transition name="fade" appear>
        <shared-ui-space>
            <shared-ui-container>
                <provider-ui-main_title>{{ $t("about_us") }}</provider-ui-main_title>

                <provider-ui-container>
                    <shared-aboutUs provider></shared-aboutUs>
                </provider-ui-container>
            </shared-ui-container>
        </shared-ui-space>
    </transition>
</template>

<script setup>
definePageMeta({
    middleware: 'provider'
});
</script>
