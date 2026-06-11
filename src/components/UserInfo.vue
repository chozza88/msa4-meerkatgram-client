<script setup>
import { useRouter } from 'vue-router';
import { useAuthStore } from '../store/auth/useAuthStore';

const authStore = useAuthStore();
const router = useRouter();
const redirectClickCreatePost=()=>{
  router.push('/post/create');
}
</script>




<template>
  <div
    class="container"
    v-if="authStore.isLoggedIn && authStore.userInfo"
  >
    <div class="profile-box">
      <div 
        class="profile bg-image-circle"
        :style="{backgroundImage: `url(${authStore.userInfo.profile})`}"
      ></div>
    </div>

    <div class="info-box">
      <div class="nick">{{ authStore.userInfo.nick }}</div>
      <div class="write-count">posts {{ authStore.userInfo.countPosts }}</div>
      <div class="redirect-box">
        <div 
          class="redirect-icon-posts-index bg-image-square"
          style="background-image: url('/icons/gallery.png');"
        ></div>
        <div 
          class="redirect-icon-posts-create bg-image-square"
          style="background-image: url('/icons/plus-sign.png');"
          @click="redirectClickCreatePost()"
          ></div>
        <div 
        class="redirect-icon-users-info bg-image-square"
          style="background-image: url('/icons/person.png');"
        ></div>
      </div>
    </div>
  </div>
</template>


<style scoped>
.container{
  padding: 10px;
  display: grid;
  grid-template-columns: 1fr 2fr;
  gap:20px
}
.info-box{
  display: flex;
  flex-direction: column;
  justify-content: space-around;
}
.redirect-box{
  display: grid;
  grid-template-columns: repeat(3,1fr);
  gap: 10px;
}
.profile{
  box-shadow: rgba(50, 50, 93, 0.25) 0px 30px 60px -12px inset, rgba(0, 0, 0, 0.3) 0px 18px 36px -18px inset;
}
</style>
