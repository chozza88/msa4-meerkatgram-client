<script setup>
import { onBeforeMount, onBeforeUnmount } from 'vue';
import { useRoute, useRouter } from 'vue-router';
import { usePostShowStore } from '../../store/post/usePostShowStore';
import { useAuthStore } from '../../store/auth/useAuthStore';
import useMyErrorStore from '../../store/error/useMyErrorStore';
import { usePostDeleteStore } from '../../store/post/usePostDeleteStore';

// 현재 경로와 관련된 기능을 사용하려면, useRoute()를 사용하면 됨.
const route = useRoute();
const router = useRouter();
const postShowStore = usePostShowStore();
const authStore = useAuthStore();
const myErrorStore = useMyErrorStore();
const postDelete = usePostDeleteStore();


const deletePost = async()=>{
  try{
    await postDelete.postDelete(route.params.id);
    authStore.userInfo.countPosts--;
    router.push("/");
  }catch(error){
    myErrorStore.setErrorInfo(error);
    router.replace('/error');
  }
}

onBeforeMount(async()=>{
  try{
    await postShowStore.getPost(route.params.id);
  }catch(error){
    myErrorStore.setErrorInfo(error);
    router.replace('/error');
  }
});
onBeforeUnmount(()=>{postShowStore.clearPostShow()});
</script>


<template>
<div class="container" v-if="postShowStore.post">
  <div class="image" :style="{backgroundImage: `url(${postShowStore.post.image})`}"></div>
  <div class="option-box">
    <div class="delete-box">
      <div 
        @click="deletePost"
        class="delete-icon"
        v-if="postShowStore.post.userId === authStore.userInfo.id"
      ></div>
    </div>
    <div class="like-box">
      <span>1919</span>
      <div class="like-icon"></div>
    </div>
  </div>  
  <p class="content">{{postShowStore.post.content}}</p>
</div>
</template>

<style scoped>
.container{
  padding: 15px;
  display: flex;
  flex-direction: column;
  gap: 15px;
}
.image{
  padding-top: 100%;
  background-repeat: no-repeat;
  background-size: cover;
  background-position: center;
}
.option-box{
  padding: 15px;
  display: flex;
  justify-content: space-between;
}
.like-box{
  display: flex;
  gap: 10px;
}

.delete-icon{
  width: 40px;
  height: 40px;
  background-image: url('/icons/delete.png');
  background-repeat: no-repeat;
  background-size: cover;
  background-position: center;
}
.like-icon{
  width: 40px;
  height: 40px;
  background-image: url('/icons/heart.png');
  background-repeat: no-repeat;
  background-size: cover;
  background-position: center;
}
.content{
  white-space: pre-wrap;
}
</style>
