<template>
  <!-- @click="dropdownToggle" -->
  <div class="">
    <div>
      <div
        class="dropdown-toggle"
        type="button"
        data-bs-toggle="dropdown"
        aria-expanded="false"
      >
        <img src="@/assets/imgs/lang.png" alt="" class="langImg" />

        <span v-if="$i18n.locale == 'en'" class="mx-1 "> english</span>
        <span v-if="$i18n.locale == 'ar'" class="mx-1"> العربية</span>
      </div>
      <div class="dropdown">
        <ul class="dropdown-menu">
          <li>
            <a class="dropdown-item" href="#">
              <div
                @click="toggleLang('ar')"
                :class="[{ active: active === 'ar' }, 'containCheckShape']"
              >
                <input
                  type="radio"
                  name="lang"
                  id="Arabic"
                  class="CheckInput"
                  hidden
                  checked
                />
                <label for="Arabic" class="d-flex align-items-center gap-2">
                 
                  <div>{{ $t("arabic") }}</div>
                </label>
              
                </div
            ></a>
          </li>
          <li>
            <a class="dropdown-item" href="#">
              <div
                @click="toggleLang('en')"
                :class="[{ active: active === 'en' }, 'containCheckShape']"
              >
                <input
                  type="radio"
                  name="lang"
                  id="English"
                  hidden
                  class="CheckInput"
                />
                <label for="English" >
                  <div>English</div>
                </label>
                </div
            ></a>
          </li>
        </ul>
      </div>
    </div>
  </div>
</template>
  <script setup>
import { useI18n } from "vue-i18n";
//   import useValidation from "~/composables/useValidation";

const toggle = ref(false);
const active = ref(false);

const { locale, t } = useI18n({ useScope: "global" });

function dropdownToggle() {
  setTimeout(() => {
    toggle.value = !toggle.value;
  }, 800);
}
function getLocal() {
  const localLang = localStorage.getItem("lang");
  if (localLang) {
    locale.value = localLang;
    document.querySelector("html").setAttribute("lang", localLang);
    // const appStore = useLangStore();
    // appStore.setLanguage(localLang);
  }
}
// toggleLang
function toggleLang(lang) {
  localStorage.setItem("lang", lang);
  active.value = lang;
  window.location.reload();
}
onMounted(() => {
  validate();
  getLocal();
});
</script>
  
  <style lang="scss" scoped>
.drop_lang {
  width: 43px;
  height: 43px;
  border: 1px solid var(--main_color);
  position: relative;
  display: flex;
  align-items: center;
  justify-content: center;
  cursor: pointer;
  border-radius: 50%;
  .langImg {
    width: 90%;
  }
}
.dropdown_lang {
  position: absolute;
  top: 55px;
  left: -25px;
  // @include dir-right(10px);

  z-index: 9;
  width: 260px;
  padding: 10px 0;
  border-radius: 8px;
  box-shadow: 0px -1px 3px 0px rgba(0, 0, 0, 0.1) inset,
    0px 3px 3px 0px rgba(0, 0, 0, 0.1);
  background: #fff;
  animation: fadeDownSmall 0.5s forwards;
  svg {
    display: none;
  }
  .active {
    background: rgba(0, 152, 219, 0.2);
    border: 2px solid var(--main_color);

    .img_lang {
      background: rgba(13, 48, 103, 0.5);
    }
    svg {
      display: block;
      color: green;
    }
  }

  .containCheckShape {
    display: flex;
    align-items: center;
    justify-content: space-between;
    border-radius: 6px;
    border: 1px solid rgba(0, 152, 219, 0.3);
    margin: 7px 10px;
    padding: 10px;

    .img_lang {
      background: rgba(0, 152, 219, 0.2);
      width: 40px;
      height: 30px;
      display: flex;
      align-items: center;
      justify-content: center;
      border-radius: 6px;
      img {
        width: 80%;
        height: 70%;
      }
    }
  }

  img {
    object-fit: cover;
  }
}

.is_ltr {
  .dropdown_lang {
    left: auto;
    right: -20px;
  }
}

html[lang="en"].dropdown_lang {
  left: unset;
  right: -25px;
}
</style>