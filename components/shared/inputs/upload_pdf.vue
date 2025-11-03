<template>
     <a :href="fileUrl" target="_blank" class="pdf-preview-link">
      <font-awesome-icon :icon="['fas', 'file-pdf']" class="f-20" />
      <span class="f-10 text-center">{{ fileName }}</span>
    </a>
  <div class="d-flex flex-column align-items-start">
    <!-- PDF Preview -->
    <a v-if="fileUrl" :href="fileUrl" target="_blank" class="pdf-preview-link">
      <font-awesome-icon :icon="['fas', 'file-pdf']" class="f-20" />
      <span class="f-10 text-center">{{ fileName }}</span>
    </a>

    <!-- File Input -->
    <label :for="inputId" class="base-file-input">
      <span v-if="!fileUrl" class="select">
        <font-awesome-icon :icon="['fas', 'file-circle-plus']" />
      </span>
      <input type="file" @change="handleFileChange" hidden :id="inputId" :name="name" accept=".pdf" />
    </label>

    <!-- Additional Info -->
    <label :for="inputId">
      <div class="mb-2 main_color font-bold">
        <span class="m-end-5">
          <slot name="title"></slot>
        </span>
        <span class="text-danger">*</span>
      </div>
      <div class="btn choose_btn mb-2">{{ $t("choose") }}</div>
      <p>
        <slot name="sub_title"></slot>
      </p>
    </label>
  </div>
</template>

<script setup>
import { ref, computed, defineProps, defineEmits } from 'vue';

const props = defineProps({
  modelValue: {
    type: String,
    default: '',
  },
  identifier: {
    type: Boolean,
    default: false,
  },
  identifierId: {
    type: String,
    default: '',
  },
  id: {
    type: String,
    required: true,
  },
  name: {
    type: String,
    required: true,
  },
  multiple: {
    type: Boolean,
    required: true,
  },
  edit: {
    type: Boolean,
    default: false,
  },
  upload: {
    type: Boolean,
    default: false,
  },
});

const emits = defineEmits(['update:modelValue', 'updateMyFiles', 'removeFile']);

const file = ref(null);
const fileName = ref('');
const fileUrl =  ref('');
// const fileUrl = computed(() => {
//   return file.value ? URL.createObjectURL(file.value) : null;
// });

const handleFileChange = (e) => {
  const selectedFile = e.target.files[0];
  if (selectedFile) {
    console.log('Selected file type:', selectedFile.type); // Debugging line
    if (validatePdfFile(selectedFile)) {
      file.value = selectedFile;
      fileName.value = selectedFile.name;
      fileUrl .value = URL.createObjectURL(selectedFile);
      emits('updateMyFiles', selectedFile);
      emits('update:modelValue', fileUrl.value);
    } else {
      console.error('Invalid file type');
      file.value = null;
      fileName.value = '';
      emits('update:modelValue', null); // Clear the modelValue if invalid
    }
  }
};

const validatePdfFile = (file) => {
  return file.type === 'application/pdf';
};

const removeFile = () => {
  if (file.value) {
    URL.revokeObjectURL(fileUrl.value); // Clean up the object URL
  }
  file.value = null;
  fileName.value = '';
  emits('update:modelValue', null);
  emits('removeFile');
};

// For proper ID handling
const inputId = props.identifier ? props.identifierId : props.id;
</script>

<style lang="scss">
.base-file-input {
  width: 80px;
  height: 80px;
  border-radius: 10px;
  border: 1px solid #0b0156;
  padding: 5px;
  margin-bottom: 15px;
  position: relative;
  display: flex;
  align-items: center;
  justify-content: center;
  background: #f6f6f6;
  color: #b3b3b3;
  font-size: 25px;

  &.identifier {
    background: #f6f6f6;
    border: 1px solid #f6f6f6;
  }

  .select img {
    width: 35px;
    height: 35px;
    object-fit: contain;
  }
}

.pdf-preview-link {
  text-decoration: none;
  color: #0b0156;
  display: flex;
  align-items: center;
  gap: 5px;
  font-size: 12px;
}

.choose_btn {
  padding: 2px 25px;
  font-size: 10px !important;
  font-weight: bold;
  color: white;
  background-color: #0b0156;
  border-radius: 5px;
}

.editIcon {
  width: 20px;
  height: 20px;
  display: flex;
  align-items: center;
  justify-content: center;
  position: absolute;
  right: 0;
  bottom: 0;
  background-color: #0b0156;
  border-radius: 50%;
  cursor: pointer;

  img {
    width: 70%;
    height: 70%;
  }
}
</style>