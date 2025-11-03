<template>
    <Transition>
        <div class="side_menu animate__animated " v-show="!isMenuActive"
            :class="[{ 'side_menu_active': isMenuActive }, { 'animate__fadeInRight': !isMenuActive }, { 'animate__fadeOutRight': isMenuActive }]">
            <font-awesome-icon :icon="['fas', 'xmark']" class="main-color text-left close_menu_icon"
                @click="toggleSideMenu" />
            <NuxtLink class="contain_dashboard_logo text-center mb-3" to="/">
                <img src="~/assets/provider_imgs/logo.svg" alt="logo" class="logo_dashboard" loading="lazy" />
            </NuxtLink>
            <ul class="side_menu_ul" v-if="user">
                <li class="about_section">
                    <NuxtLink to="/">
                        <div>
                            <img src="~/assets/provider_imgs/home.png" alt="homeIcon" class="sm_img" loading="lazy">
                            <span>{{ $t('home') }} </span>
                        </div>
                        <font-awesome-icon :icon="['fas', 'chevron-left']" />
                    </NuxtLink>
                </li>
                <li :class="[{ 'router-link-active': isActive('orders') }, 'about_section']" v-if="orders_permission">
                    <NuxtLink to="/orders/new">
                        <div>
                            <img src="~/assets/provider_imgs/home.png" alt="homeIcon" class="sm_img" loading="lazy">
                            <span>{{ $t('orders') }}</span>
                        </div>
                        <font-awesome-icon :icon="['fas', 'chevron-left']" />
                    </NuxtLink>

                </li>
                <li class="about_section" v-if="add_employee_permission">
                    <NuxtLink to="/employees">
                        <div>
                            <img src="~/assets/provider_imgs/home.png" alt="homeIcon" class="sm_img" loading="lazy">
                            <span>{{ $t('employees') }} </span>
                        </div>
                        <font-awesome-icon :icon="['fas', 'chevron-left']" />
                    </NuxtLink>
                </li>
                <li class="about_section" v-if="contact_us_permission">
                    <NuxtLink to="/contact_us">
                        <div>
                            <img src="~/assets/provider_imgs/home.png" alt="homeIcon" class="sm_img" loading="lazy">
                            <span>{{ $t('contact_us') }} </span>
                        </div>
                        <font-awesome-icon :icon="['fas', 'chevron-left']" />
                    </NuxtLink>
                </li>
                <li class="about_section">
                    <NuxtLink to="/about_us">
                        <div>
                            <img src="~/assets/provider_imgs/home.png" alt="homeIcon" class="sm_img" loading="lazy">
                            <span>{{ $t('about_us') }} </span>
                        </div>
                        <font-awesome-icon :icon="['fas', 'chevron-left']" />
                    </NuxtLink>
                </li>
                <li class="about_section">
                    <NuxtLink to="/terms_and_conditions">
                        <div>
                            <img src="~/assets/provider_imgs/home.png" alt="homeIcon" class="sm_img" loading="lazy">
                            <span>{{ $t('terms_and_conditions') }} </span>
                        </div>
                        <font-awesome-icon :icon="['fas', 'chevron-left']" />
                    </NuxtLink>
                </li>
                <li class="about_section">
                    <NuxtLink to="/privacy_policy">
                        <div>
                            <img src="~/assets/provider_imgs/home.png" alt="homeIcon" class="sm_img" loading="lazy">
                            <span>{{ $t('privacy_policy') }} </span>
                        </div>
                        <font-awesome-icon :icon="['fas', 'chevron-left']" />
                    </NuxtLink>
                </li>
                <li class="about_section">
                    <NuxtLink to="/auth/login" @click="logout">
                        <div>
                            <img src="~/assets/provider_imgs/logOut.png" alt="homeIcon" class="sm_img" loading="lazy">
                            <span>{{ $t('logout') }} </span>
                        </div>
                        <font-awesome-icon :icon="['fas', 'chevron-left']" />
                    </NuxtLink>
                </li>
            </ul>
        </div>
    </transition>
</template>

<script setup>

const isMenuActive = inject('isMenuActive');
const toggleSideMenu = inject('toggleSideMenu');
const route = useRoute(); // Use route to track route changes
const user = ref(null);
const orders_permission = ref(null);
const contact_us_permission = ref(null);
const add_employee_permission = ref(null);


const logout = () => {
    useproviderStore().handelLogout()
    setTimeout(() => {
        navigateTo('/auth/login')
    }, 3000)
};

const isActive = (path) => {
    return route.path.includes(path)
}
onBeforeMount(() => {
    user.value = useproviderStore().provider
    if (user.value.have_parent) {
        orders_permission.value = user.value.orders_permission
        contact_us_permission.value = user.value.contact_us_permission
        add_employee_permission.value = user.value.add_employee_permission
        console.log(orders_permission.value, contact_us_permission.value,
            orders_permission.value)
    } else {
        orders_permission.value = true
        contact_us_permission.value = true
        add_employee_permission.value = true
        console.log(orders_permission.value, contact_us_permission.value,
            orders_permission.value)
    }

});
</script>