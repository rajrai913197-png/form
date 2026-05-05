 
// let Name = "raj";
// let user = prompt("Enter 0 or 1");
// if (user == 0) {
//   alert("Name is required");
// } else if (user == 1) {
//   alert("Welcome " + Name);
// }

// let num = parseInt(prompt("Enter your num"));

// if (num % 2 === 0) {
//   alert("It is even");
// } else {
//   alert("It is odd");
// }

// let user = parseInt(prompt("Enter your Number"));

// if (user >= 95) {
//   alert("It's A grade");
// } else if (user >= 70) {
//   alert("It's B grade");
// } else if (user >= 50) {
//   alert("It's C grade");
// } else {
//   alert("It's Fail");
// }

// for (let i = 10; i >= 1; i--) {
//   console.log(i);
// }

// let str = " Cybrom Bhopal ";
// console.log(str.trim());

// let arr = ["HTML", "CSS", "JS"];

// arr.push("hello");
// console.log(arr);


// let num = parseInt(prompt("Enter the num"));
// let sum = 0;

// for (let i = 1; i <= num; i++) {
//   sum = sum + i;
// }

// alert("Total sum is: " + sum);


// function lol() {
//   alert("alert");
// }


// function showAlert() {
//   alert("js is essy");
// }


// let arr = [1 , 2 , 3 , 4 , 5 ]

// for (let i = 0; i; index++) {
 
  
// }
// let box1=()=>{
//     let box1 = document.getElementById("bigbox")
//     box1.style.backgroundImage = "url('img1.jpg')"
// }
// let box2=()=>{
//     let box1 = document.getElementById("bigbox")
//     box1.style.backgroundImage = "url('img3.jpg')"
// }
// let box3=()=>{
//     let box1 = document.getElementById("bigbox")
//     box1.style.backgroundImage = "url('img4.jpg')"
// }
// let box4=()=>{
//     let box1 = document.getElementById("bigbox")
//     box1.style.backgroundImage = "url('img5.jpg')"
// }
// let box5=()=>{
//     let box1 = document.getElementById("bigbox")
//     box1.style.backgroundImage = "url('img6.jpg')"
// }
// let box6=()=>{
//     let box1 = document.getElementById("bigbox")
//     box1.style.backgroundImage = "url('img7.jpg')"
// }




//  let obj ={
//   myName = "raj",
//   myAge = 10,
//   myCity = "bhopal",
//   Myhome = "shahgarh"


//  }
//  console.log(obj.myName)


//  let value = {
//     name : "raj",
//     school : "cybrom",
//     city : "bhopal"
//  }

//  let {Name,school} = value;
//  console.log(name);
//  console.log(school);
 


//  let student1 = {
//    roll : 50,
//    age : 20,
//    batch : "PPO1"

//  }

//  let student2 = {
//    roll : 23,
//    age : 27,
//    batch : "PPO2"

//  }
 
//  console.log();



//  let values = [ 10,2,5,8,9,7];

// let hello = values.filter((e)=>{

//    return e%2==0


//  }
// )
// console.log(hello);

//  let arr = [20,5,6,8,9];

//  let hello =arr.map((e)=>{

//    return  e*2


//  })
//  console.log(hello);


// let mydata = [{
//  name : "raj",
//  age : 20,
//  city : "bhopal"


// },{
//      name : "vishwajeet",
//  age : 22,
//  city :"sagar"

// },{
//      name : "raj",
//  age : 20,
//  city :" indore"

// }]

// let hello = mydata.map((e)=>{
// let box = document.getElementById("box")

// box.innerHTML += `
// <div id = "bhai">
// <H2>  ${e.name} </H2>
// <H2> ${e.city}</H2>
// <H2> ${e.age}</H2>
// </div>
// `
 


// })




let obj = [{
 
    name :"raj",
    role : "developer",
    age :20,
    clg :"LNCT"
 


},]

// let{ name,role}= obj;

// console.log(name);
// console.log(role);


// for (let ob in obj) {
    
//     console.log(obj[ob]);
    
    


    
// }

// let big = obj.map((e)=>{
// let max = document.getElementById("maxbox")


// max.innerHTML += `
// <h2>${e.name}</H2>
// <h2>${e.role}</H2>
// <h2>${e.age}</H2>
// <h2>${e.clg}</H2>


// `






// })


let mydata=async()=>{

  let api = "https://jsonplaceholder.typicode.com/posts"
  let res =  await fetch(api,{method:"GET"})

  let data = await res.json()
//   console.log(data);

  let newData = data.map((e)=>{
   let mainBox = document.getElementById("box")
    //  console.log(e.name);
     mainBox.innerHTML += `
     
      <tr>
      <td>${e.userId}</td>
      <td>${e.id}</td>
      <td>${e.title}</td>
      <td>${e.body}</td>
     </tr>
     
     
     `
   


  })



}
mydata()

















 