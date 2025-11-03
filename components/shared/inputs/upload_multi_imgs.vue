<template>
    
    <div
      id="previewContainer"
      class="d-flex align=items-center gap-10 my-2 flex-wrap"
    >
      <label :for="identifierId" class="base-image-input identifier">
      <span  class="select">
        <img src="@/assets/imgs/camera.svg" alt="" class="" />
      </span>
    
      <!-- <input type="file" @change="handleFileChange" hidden :id="identifierId" :name="name" accept="image/*" /> -->
      <input
          type="file"
          :id="identifierId"
          ref="imageInput"
          multiple
          accept="image/*"
          @change="handleImageUpload"
          hidden
        />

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
    <div
     
        class="d-flex gap-1 flex-wrap mb-3 "
      >
      <div class="containImg"    v-for="(image, index) in imagesArray"
      :key="index">
        <img :src="image.image" class="preview-image" />
  
  <div @click="removeImage(index)" class="removeSrc text-danger">
    <font-awesome-icon :icon="['fas', 'trash-can']" class="f-10" />
  </div>
      </div>
      </div>
  </template>
    
    <script setup>
    const props = defineProps({
      images: {
        type: Array,
      },
      identifierId: {
        type: String,
      }
    }  )
    
    
  import { ref } from "vue";
  const imagesArray = ref([]);
  const imageInput = ref(null);
  const toast = ref(null);
  const emits = defineEmits(["updateMyImgs"]);
  
  
  const handleImageUpload = () => {
    const input = imageInput.value;
    const files = input.files;
  
    if (files && files.length > 0) {
      for (let i = 0; i < files.length; i++) {
        const file = files[i];
        if (validateImageFile(file)) {
          const reader = new FileReader();
          reader.onload = (e) => {
            imagesArray.value.push({
              image: e.target.result,
              file: file,
              name: `Image ${imagesArray.value.length + 1}`,
            });
          };
          reader.readAsDataURL(file);
        } else {
          // Handle validation error
          toast.add({
            detail: $t("uploadImageError"),
            life: 3000,
            severity: "error",
          });
        }
      }
    }
    // this.$emit("updateMyImgs", imagesArray.value);
    // emits["updateMyImgs" , imagesArray.value]
    emits('updateMyImgs', imagesArray.value);
  
    
  };
  
  const validateImageFile = (file) => {
    const allowedTypes = ["image/jpeg", "image/png", "image/gif"];
    return allowedTypes.includes(file.type);
  };
  
  const removeImage = (index) => {
    imagesArray.value.splice(index, 1);
  };
  onMounted(() => {
    imagesArray.value = props.images
  })
  </script>
    
    <style scoped lang="scss">
  .base-image-input img {
    border-radius: 20px;
    object-fit: cover;
  }
  .containImg{
    width: 100px;
    height: 100px;
    object-fit: contain;
    position: relative;
    img{
      width: 100%;
      height: 100%;
    }
  }
  .removeSrc{
    position: absolute;
    top: 0px;
    left: 8px;
    z-index: 10;
    :hover{
      cursor: pointer;
      transform: scale(1);
    }
  }
  </style>
    