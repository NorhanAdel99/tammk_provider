<template>
  <div class="form-group" v-if="textarea">
    <label :for="id" class="form-label">
      <span class="m-end-5">
       <slot></slot>
      </span>
      <span class="text-danger req">*</span>
    </label>
    <textarea :class="mode" :id="id" :placeholder="placeholder" :readonly="readonly" rows="7" :value="modelValue"
      @input="$emit('update:modelValue', $event.target.value)"></textarea>
  </div>
  <div class="form-group" v-else>
    <label :for="id" class="form-label">
      <span class="m-end-5">
        <slot></slot>
      </span>
      <span class="text-danger">*</span>
    </label>
    <input :type="type" :class="mode" :placeholder="placeholder" :readonly="readonly" :id="id" ref="theInput" :value="modelValue"
      @input="$emit('update:modelValue', $event.target.value)" :disabled="disabled" />
  </div>
</template>
<script>
export default {
  emits: ["update:modelValue"],
  props: {
    modelValue: {
      type: String,
      required: true,
      default: null,
    },
    type: {
      type: String,
      required: false,
      default: null,
    },
    mode: {
      type: Array,
      required: false,
      default: "form-control",
    },
    id: {
      type: String,
      required: true,
      default: null,
    },
    textarea: {
      type: Boolean,
      required: false,
      default: false,
    },
    readonly: {
      type: Boolean,
      required: false,
      default: false,
    },
    placeholder: {
      required: false,
      default: null,
    },
    name: {
      type: String,
      required: false,
      default: null,
    },
    rules: {
      type: String,
      required: false,
      default: null,
    },
    disabled:{
      type: Boolean,
      required: false,
      default: false,
    }
  },
};
</script>
<style>
.form-control {
  background: #f2f2f2 !important;
  border-color: unset !important;
  box-shadow: unset !important;
  font-size: unset;
}

</style>