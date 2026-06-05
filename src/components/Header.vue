<script setup>
import { ref } from 'vue';
import MyButton from './button/MyButton.vue';
import { useRouter } from 'vue-router';
import { useAuthStore } from '../store/auth/useAuthStore.js';

const authStore = useAuthStore();
const router = useRouter();

const redirectMain = ()=>{
  router.push('/');
}

const redirectLogin = ()=>{
  // push는 이전 이력을 남기고,
  // replace는 이력을 남기지 않음.
  router.push('/login');
}

const redirectRegistration = ()=>{
  router.push('/resistration');
}

const logout = async ()=>{
  await authStore.logout();
  router.replace('/')
}
</script>

<template>
  <div class="header">
    <div class="title-box">
      <h1 class="title" @click="redirectMain">Meerkatgram</h1>      
    </div>
    <div class="btn-box">
      <MyButton 
        v-if="!authStore.isLoggedIn"
        @click="redirectLogin()"
        :content="'Sign In'"
        :color="'gray'"
        :size="'small'"
      />
      <MyButton 
        v-if="!authStore.isLoggedIn"
        :content="'Sign Up'"
        :color="'white'"
        :size="'small'"
        @click="redirectRegistration()"
      />
      <MyButton 
        
        v-if="authStore.isLoggedIn"
        :content="'Logout'"
        :color="'black'"
        :size="'small'"
        @click="logout"
      />
    </div>
  </div>
  <hr>
</template>

<style scoped>
.header{
  padding: 10px;
  display: flex;
  justify-content: space-between;

}
.title-box{
  display: flex;
  align-items: center;
}
.title{
  font-size: 20px;
  cursor: pointer;
}

.btn-box{
  display: flex;
  gap: 10px;
}
</style>
