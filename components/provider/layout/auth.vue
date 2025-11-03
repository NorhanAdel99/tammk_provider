<template>
    <Transition>
      <div class="auth_body py-3">
        <div class="container">
         
         <div class="conain_logIn_form">
             <img src="../../../assets/provider_imgs/logo.svg" alt="" class="provider_logo mb-3">
             <div class="login_card">
                 <slot></slot>
             </div>
         </div>
     </div>
      </div>
    </Transition>
</template>