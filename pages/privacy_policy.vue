<template>
    <transition name="fade" appear>
        <shared-ui-space>
            <shared-ui-container>
                <provider-ui-main_title>{{ $t("privacy_policy") }}</provider-ui-main_title>
                <provider-ui-container>
                    <shared-privacy_policy provider></shared-privacy_policy>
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
