export const content = (val)=>{
  if(!val || val.trim() === ""){
    return "컨텐츠는 필수 입니다."
  }
  return "";
}
export const image = (val)=>{
  if(!val){
    return "이미지는 필수 입니다."
  }
  return "";
}
