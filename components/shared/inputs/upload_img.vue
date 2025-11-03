<template>
  <div class="d-flex align-items-center gap-1 " v-if="identifier">
    <label :for="identifierId" class="base-image-input identifier">
      <img v-if="imageUrl" :src="imageUrl" alt="Image Preview" />
      <span v-if="!imageUrl" class="select">
        <img src="@/assets/imgs/camera.svg" alt="" class="" />
      </span>
    
      <input type="file" @change="handleFileChange" hidden :id="identifierId" :name="name" accept="image/*" />

    </label>
    <label :for="identifierId">
      <div class="mb-2 main_color font-bold">
        <span class="m-end-5">
          <slot name="title"></slot>
        </span>
        <span class="text-danger">*</span>
      </div>
      <div class="btn choose_btn mb-2" >{{ $t("choose") }}</div>
      <p>
        <slot name="sub_title"></slot>
      </p>
    </label>
  </div>
  <div class="d-flex align-items-center justify-content-center gap-1 " v-else>
    <label :for="id" class="base-image-input">
      <img v-if="imageUrl" :src="imageUrl" alt="Image Preview" />
      <span v-if="!imageUrl" class="select">
        <img src="@/assets/imgs/user.svg" alt="" class="" />
      </span>
      <div v-if="!imageUrl" class="editIcon">

        <img src="@/assets/imgs/edit.svg" alt="" class="" />
      </div>
      <input type="file" @change="handleFileChange" hidden :id="id" :name="name" accept="image/*" />

    </label>

  </div>

</template>

<script setup>
import { ref, onMounted, defineProps, defineEmits } from "vue";

const props = defineProps({
  modelValue: {
    type: String,
    required: true,
  },
  additionalValue: {
    type: String,
    default: "",
  },
  identifier: {
    type: Boolean,
    default: false,
  },
  identifierId: {
    type: String,
    default: "",
  },
  id: {
    type: String,
    required: true,
    default: null,
  },
  index: {
    type: Number,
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
  imageUrl: {
    type: String,
    default: "",
  },
});

const emits = defineEmits(["update:modelValue", "updateMyImgs", "removeImage" ,"updateMyImgs2"]);

const imageUrl = ref(props.modelValue);

const handleFileChange = (e) => {
  const file = e.target.files[0];
  if (file && validateImageFile(file)) {
    const reader = new FileReader();
    reader.onload = (event) => {
      imageUrl.value = event.target.result;
      emits("updateMyImgs", imageUrl.value);
      emits("update:modelValue", imageUrl.value);
    };
    reader.readAsDataURL(file);
  } else {
    console.error("Invalid file type");
    imageUrl.value = require('@/assets/imgs/profile.svg');
  }
};

const validateImageFile = (file) => {
  const allowedTypes = [
    "image/jpeg",
    "image/png",
    "image/gif",
    "image/jpg",
    "image/webp",
    "image/avif",
    "image/svg+xml",
  ];
  return allowedTypes.includes(file.type);
};

const removeImage = () => {
  imageUrl.value = null;
  emits("update:modelValue", null);
  emits("removeImage");
};
</script>

<style  lang="scss">
.base-image-input {
  width: 80px;
  height: 80px;
  border-radius: 50%;
  object-fit: cover;
  border: 1px solid #0b0156;
  padding: 5px;
  margin-bottom: 15px;
  position: relative;
  display: flex;
  align-items: center;
  justify-content: center;
&.identifier{
  background: #f6f6f6;
  border: 1px solid #f6f6f6;
}
  img {
    width: 100%;
    height: 100%;
    border-radius: 50%;
    object-fit: cover;
  }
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

.choose_btn {
  padding: 2px 25px;
  font-size: 10px !important;
  font-weight: bold;
  color: white;
  background-color: #0b0156;
  border-radius: 5px;
}

.camera {
  width: 35px;
  height: 35px;
  object-fit: contain;
}
</style>