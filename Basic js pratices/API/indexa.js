
// const makeReqeust = (method, url,data) => {
//     const mrm = new XMLHttpRequest();
//     // console.log(mrm)

//     mrm.open(method, url);
    
//     mrm.setRequestHeader('Content-type','application/json');

//     mrm.onload = () => {
//         let data = mrm.response;
//         console.log(JSON.parse(data));
//     }
//     mrm.onerror = () => {
//         console.log('erroe is here');

//     }

//     mrm.send(JSON.stringify(data));
// }

// const sendData = () => {
//  makeReqeust('POST','https://jsonplaceholder.typicode.com/posts',{  title: 'foo',
//     body: 'bar',
//     userId: 1,
// });

// }
// const updateData = () => {
//  makeReqeust('PUT','https://jsonplaceholder.typicode.com/posts/1',{ id: 1,
//     title: 'foo',
//     body: 'bar',
//     userId: 1,
// });

// }

// const Patching = () => {
//  makeReqeust('PATCH','https://jsonplaceholder.typicode.com/posts/1',{ 
//     title: 'foomrm',
    
// });

// }





// const getData = () => {
//  makeReqeust('GET','https://jsonplaceholder.typicode.com/posts');

// }

// // sendData();
// Patching();

// console.clear();

// fetch('https://jsonplaceholder.typicode.com/posts/1').then((res)=>
//     res.json())
// .then((res)=>console.log(res));