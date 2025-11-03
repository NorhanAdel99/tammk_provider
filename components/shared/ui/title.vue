<template>
    <div class="btnShabe mb-3">
        <slot name="title"></slot>
    </div>
    <h4 class="font-bolder mb-3 main_color">
        <slot name="sub_title"></slot>
    </h4>
</template>
<style lang="scss" scoped>
.btnShabe {
    background: linear-gradient(to right, #023b8a, #004694, #00509e, #005ba8, #0066b1, #006eb8, #0076c0, #007ec7, #0086ce, #008ed5, #0096dc, #009ee3);
    padding: 8px 25px;
    border-radius: 20px;
    text-align: center;
    color: white;
    width: fit-content;

}
</style>