<script setup>
import { onBeforeMount } from 'vue';
import { useRoute, useRouter } from 'vue-router';
import { usePostShowStore } from '../../store/post/usePostShowStore';

// 현재 경로와 관련된 기능을 사용하려면, useRoute()를 사용하면 됨.
const route = useRoute();
const router = useRouter();
const postShowStore = usePostShowStore();

onBeforeMount(async()=>{
  try{
    await postShowStore.getPost(route.params.id);
  }catch(error){
    const msg = error?.response?.data.data?error?.response?.data.data:"포스트 획득 실패";
    alert(msg);
    router.replace('/')
  }
});
</script>


<template>
<div class="container">
  <div class="image" :style="{backgroundImage: `url(${postShowStore.post.image})`}"></div>
  <div class="option-box">
    <div class="delete-icon"></div>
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
