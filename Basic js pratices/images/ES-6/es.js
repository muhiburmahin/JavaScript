// let x=50;
// let y=60;

// console.log(`sum is ${x+y} sdf`)

// const add = (x,y)=>{
//     let sum = x+y;
//     console.log(sum);

// }

// add(22,33);

// x=4;
// console.log(x);
// var x;

// function mrm(x,y,z,a){
// //   let sum=(x+y+z);
// //   console.log(`The sum is ${x+y+z}`);
// return x+y+z+a;
// }

// let arr=[11,22,33,44]
// // console.log(mrm(arr[0],arr[1],arr[2],arr[3]));
// // console.log(mrm(3,4,5,...arr))
// console.log(3,4,...arr)



// function student(name,age){
//    return{
//      name,
//      age}
// }
// console.log(student("mam",22));

// let message = {
//     body : function(){
//         return `hi mrm`
//     }
// }
// console.log(message.body())



// const names =["M","A","H","I","N"]
// for(let name of names){
//     console.log(name)
// }

// let parsonal = {
//     name : "MRM",
//     ID : 202,
//     CGPA : 3.35
// }

// for(let m in parsonal)
// {
//     // console.log(m)
//     // console.log(parsonal[m])
//     console.log(`${m} : ${parsonal[m]}`)
// }

// let arr = [11,22,33,44,55]

// for(let i=0;i<arr.length;i++)
// {
//     console.log(arr[i])
// }

// let arr = [11,22,33,44,55]

// arr.forEach(function (a){
//     console.log(a)
// })



// let arr = [11,22,33,44,55]

// let sarr =[];
// arr.forEach(function(i){
//     sarr.push(i+5);
// })
// console.log(sarr)

// let arr = [11,22,33,44,55]

// let sarrr=arr.map(function (a){
//     return a*a;
// })
// console.log(sarrr)


// let arr = [11,22,33,44,8,4,2,55]

// let sarrr=arr.filter(function (a){
//     return a>20;
// })
// console.log(sarrr)


let parsonal = [

    {
          name : "MRM",
          ID : 202,
          CGPA : 3.35
    },
    {
         name : "NRN",
          ID : 201,
          CGPA : 2.00
    },
    {
         name : "FF",
          ID : 201,
          CGPA : 3.75
    },
    {
         name : "JHP",
          ID : 244,
          CGPA : 2.25
    }
]

// function pars(){
//     return parsonal.filter(function (i){
//         return i.CGPA>3;
//     }).map(function(y){
//         return y.name;
//     });
// }

const pars= () => parsonal.filter((x)=>x.CGPA >3).map((y)=>y.name);



console.log(pars());