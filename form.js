let btn = ()=>{
let name = document.getElementById("nameInp").value.trim()
let namePara = document.getElementById("namePara")
let gmail = document.getElementById("gmailInp").value.trim()
let gmailPara = document.getElementById("gmailPara")
let pass = document.getElementById("passInp").value.trim()
let passPara = document.getElementById("passPara")
let pattern = /^(?=.*[A-Z])(?=.*[a-z])(?=.*\d)(?=.*[@#$%]).{6,}$/;
let conf = document.getElementById("confInp").value.trim()
let confPara = document.getElementById("confPara")



if (name === "") {
    namePara.innerHTML = "Plz fill your full name"
    return false
}
if (!(gmail.includes("@")&& gmail.includes("gmail.com"))) {
    gmailPara.innerHTML = " plz enter valid gmail"
    return false
}
if (!(pass.match(pattern))) {
    passPara.innerHTML = "plz make strong password"
    return false
}
if (conf!==pass) {
    confPara.innerHTML = "your password in invalide"
    return false
}

 localStorage.setItem("NameOne",name)
 localStorage.setItem("helloMail",gmail)
 localStorage.setItem("helloPass",pass)
 location.href = "form2.html"
 return false
 
 



}


let subBtn = ()=>{
let myGmail = document.getElementById("myGmail").value.trim()
let localGmail = localStorage.getItem("helloMail")
let myPass = document.getElementById ("myPass").value.trim()
let localPass = localStorage.getItem("helloPass")

if (myGmail=== localGmail && myPass === localPass ) {
    alert("Login succesfully")
    location.href = "form3.html"
   
}else{
    alert("login failed")
   
}



return false








}
let box = document.getElementById("box")
let localFunction = async() =>{
let api = "https://jsonplaceholder.typicode.com/comments"
let res = await fetch(api,{method: "GET"})
let data =  await res.json()
 let deta = data.map((e)=>{

 box.innerHTML += `
 <tr>
 <td> ${e.postid}</td>
 <td> ${e.id}</td>
 <td> ${e.name}</td>
 <td> ${e.gmail}</td>
 <td> ${e.body}</td>
  
 
 
 
 
 </tr>
 
 `







 })






}

localFunction()
