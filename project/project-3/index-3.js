const selectFontSize = document.querySelector("#selectFontSize");
const sbc = document.querySelector("#selectBackgroundColor");
const btn = document.querySelector("#btn");
const main = document.querySelector("#main");

selectFontSize.addEventListener("click",function(event){
  const svalue =event.target.value;
  
  main.style.fontSize=svalue;
  localStorage.setItem("fontSize",svalue)
});


sbc.addEventListener("click",function(event){
    const scolor =event.target.value;
  main.style.backgroundColor=scolor;
  localStorage.setItem("fontColor",scolor);
});



saveValue=(fontSize,fontColor)=>{
    selectFontSize.value=fontSize;
    sbc.value=fontColor;
    main.style.fontSize=fontSize;
    main.style.backgroundColor=fontColor;


};
btn.addEventListener("click",function(){
    localStorage.removeItem("fontSize");
    localStorage.removeItem("fontColor");
    saveValue("16px","aqua");
});


function colorSet(){
  const fontSize =localStorage.getItem("fontSize");
  const fontColor= localStorage.getItem("fontColor");
    
  if(fontSize&&fontColor){
   saveValue(fontSize,fontColor); 
  }
  if(!fontSize&&!fontColor){
   saveValue("16px","aqua"); 
  }
  if(fontSize&&!fontColor){
   saveValue(fontSize,"aqua"); 
  }
  if(!fontSize&&fontColor){
   saveValue("16px",fontColor); 
  }
  
    
};





colorSet();
