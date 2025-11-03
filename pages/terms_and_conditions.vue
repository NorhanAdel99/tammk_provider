<template>
    <transition name="fade" appear>
        <shared-ui-space>
            <shared-ui-container>
                <provider-ui-main_title>{{ $t("terms_and_conditions") }}</provider-ui-main_title>
                <provider-ui-container>
                    <shared-terms_and_conditions provider></shared-terms_and_conditions>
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

