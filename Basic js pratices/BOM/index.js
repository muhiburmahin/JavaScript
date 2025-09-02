// console.log(window.location);
// console.log(location.href);
// console.log(location.protocol);
// console.log(location.hostname);
// console.log(location.port);
// console.log(location.pathname);

// const div = document.querySelector(".location-div");
// console.log(div);

// var p1 = div.children[0];
// p1.innerHTML = location.href;
// var p2 = div.children[1];
// p2.innerHTML = location.protocol;
// var p3 = div.children[2];
// p3.innerHTML = location.hostnamee;
// var p4 = div.children[3 ];
// p4.innerHTML = location.port;


// var btn=document.querySelector("#vbtn");
// // console.log(btn);
// btn.addEventListener("click",function(){

//     location.assign("https://github.com/muhiburmahin")
// });


// function dst(){
//     let value = confirm("Do you want to delet?");
//     if(value){
//         console.log("Deleted");

//     }
//     else{
//         console.log("Not Deeleted");
//     }
// }

// dst();
//   function wcm() {
//             var h1 = document.createElement('h1');
//             let text;
//             var name = document.getElementById('nameInput').value;

//             if (name.trim() === '') {
//                 text = 'No name found';
//             } else {
//                 text = name;
//             }

//             var textNode = document.createTextNode(text);
//             h1.appendChild(textNode);
//             document.body.appendChild(h1);
//         }

// function wcm() {
//   const name = prompt("Enter Your Name:");
//   const h1 = document.createElement('h1');

//   if (name === null || name.trim() === '') {
//     h1.textContent = 'No name found';
//   } else {
//     h1.textContent = name;
//   }

//   document.body.appendChild(h1);
// }

// wcm();


// setTimeout(() => {
//   console.log("hi");
// }, 3000);


// setTimeout(display,2000);

// function display(){
//   console.log("mrm");
// }

//  const saveButton = document.querySelector(".save-btn");
//  const message = document.querySelector(".message");

// saveButton.addEventListener("click", saveUser);

// function saveUser() {
//     message.textContent = "user registration successful";
//     setTimeout(()=>{
//       message.textContent ="";
//     },3000);
// }



// const saveButton = document.querySelector(".save-btn");
// const message = document.querySelector(".message");


// saveButton.addEventListener("click", dispiayCount);
// function dispiayCount() {
//     let count = 1;
//     message.textContent = count;

//     setInterval(() =>{
//         count++;
//         message.textContent = count;
//     },2000);
// }

// var btnn=document.querySelector("#btn");
// var text= document.querySelector("#inpu");

// btnn.addEventListener("click",asdf);

// function asdf(){
//   var asd = text.value;
//   console.log(asd);
// }


// document.querySelector("#btn").addEventListener("click",function(){

//   var mrm =document.querySelector("#inpu").value;
//   //console.log(mrm);

//   try{
//    if(mrm<5)
//      {
//        throw "input is too low"
//      }   
//      else if(num>10){
//       throw "input is too high"
//      }
//   }catch(err){
//     console.log(err);
//   }
// })

var c=document.querySelector("#can");
var ctx=c.getContext("2d");

ctx.linewidth=3;
ctx.strokrStyle = "black";
ctx.strokeRect(10,10,380,280);
ctx.fillStyle = "green";
ctx.fillRect(12,12,376,276);

var cx=c.width /2;
var cy=c.height/2;
ctx.beginPath();
ctx.arc(cx,cy,90,0,2*Math.PI,false);
ctx.fillStyle = "red";
ctx.fill();
ctx.stroke();




