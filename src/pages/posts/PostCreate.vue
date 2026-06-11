<script setup>
import { reactive, ref } from 'vue';
import MyButton from '../../components/button/MyButton.vue';
import { useFileStore } from '../../store/file/useFileStore.js';
import postCreatValidator from '../../util/validator/domain/post/postCreatValidator.js';
import { usePostCreateStore } from '../../store/post/usePostCreateStore.js';
import { useRouter } from 'vue-router';
import { useAuthStore } from '../../store/auth/useAuthStore.js';

const fileStore = useFileStore();
const postCreateStore = usePostCreateStore();
const authStore = useAuthStore();
const router = useRouter();
const preview = ref(null);
const selectedFile = ref(null);
const postCreateData = reactive({
  content: '',
  image: '',
}) 

const handleSubmit = async()=>{
  // 유효성 검사
  const validationList = [
    postCreatValidator.content(postCreateData.content),
    postCreatValidator.image(postCreateData.image),
  ];

  // 에러리스트만 필터링하여 새로운 배열을 만듦
  const errorList = validationList.filter(val => val);
  
  // 에러리스트가 존재할 때 실행
  if(errorList.length > 0){
    alert(errorList.join('\n'));
    return;
  }

  try{
    await postCreateStore.postCreate(postCreateData);
    alert("게시글이 등록되었습니다.");
    authStore.userInfo.countPosts++;
    router.replace("/");
  }catch(error){
    const data = error.response.data;
    if(data.code === 'E11'){
      alert(data.data);
    }else if(data.code === 'E21'){
      alert("잘못된 양식입니다.")
    }else{
      myErrorStore.setErrorInfo(error);
      router.replace('/error');
    }
  }
}

const handleChangeimage= async (e) => {
  const file = e.target.files[0];

  if(file){
    if(preview.value){
      URL.revokeObjectURL(preview.value);
    }

    // API 서버에 파일 저장 요청
    const fileUri = await fileStore.uploadPost(file);

    if(fileUri){
      postCreateData.image = fileUri;
      
      selectedFile.value = file;
      
      // 파일 객체를 브라우저에서 접근 가능한 임시 URL로 변환
      preview.value = URL.createObjectURL(file);
    }

  }
}
</script>


<template>
  <div class="container">
    <textarea 
      class="content"
      placeholder="내용작성"
      v-model="postCreateData.content"
    ></textarea>
    <input 
      type="file" 
      accept="image/*" 
      @change="handleChangeimage"
    >
    <div
      class="preview"
      v-if="preview"
      :style="{backgroundImage: `url(${preview})`}"
    ></div>
    <MyButton
    :size="'middle'"
    :color="'gray'"
    :content="'Write'"
    @click="handleSubmit"
  ></MyButton>
  </div>
  
</template>



<style scoped>
.container{
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 20px;
}
.content{
  min-width: 300px;
  border-radius: 10px;
  padding: 20px;
}
.preview{
  width: 70px;
  height: 70px;
  background-repeat: no-repeat;
  background-position: center;
  background-size: cover;
  border-radius: 50%;
}
</style>
