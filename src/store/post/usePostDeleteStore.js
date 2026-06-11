import { defineStore } from "pinia";
import myAxios from "../../api/myAxios";

 

export const usePostDeleteStore = defineStore('postDelete', ()=>{
  const postDelete = async (id)=>{
    try{
      const url = `/api/posts/${id}`;
      await myAxios.patch(url);
    }catch(error){
      console.error(error);
      throw error;
    }
  }
  return {
    postDelete,
  }
})
