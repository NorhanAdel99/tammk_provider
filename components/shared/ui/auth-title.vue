<template>
   <div>
    <h5 class="text-center font-bold mb-3 main_color">
        <slot name="main_title"></slot>
    </h5>
    <p class="text-center text-muted mb-3 font-bold">
        <slot name="sub_title"></slot>
    </p>
   </div>
</template>
<script>
import { defineComponent } from '@vue/composition-api'

export default defineComponent({
    setup() {
        
    },
})
</script>
