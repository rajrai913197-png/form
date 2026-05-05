// que 1 ARRAY SUM

// let arr = [ 10,30,40,50,60];
// let sum = 0;

// for (let i = 1; i < arr.length ; i++) {
 
//     sum = sum + arr[i]
//     console.log(sum);
    
// }

//  que 2 ARR AVRAGE 

// let arr = [10,40,60,70,30];
// let hello =arr.length
// let sum = 0;
// for (let index = 0; index <arr.length; index++) {
   
//     sum = sum + arr[index]
//     console.log(sum/hello);
    
   
    
// }

// que 3 maximum eliment

// let arr = [10,8,7,30,1];
// let max = arr[0];
// for (let i = 1; i < arr.length; i++) {
//    if (arr[i]>max) {
    
//     max = arr[i]
   
    

   
    


//    }
    
    
// }
//  console.log(max);
// ques 4 minmum eliment

// let arr = [29,9,5,8,2];
// let min = arr[0];

// for(i=1;i<arr.length;i++){
// if (arr[i]<min) {
//     min = arr[i]
    
    
    
// }



// }

// console.log(min);

// ques 5 find the sec largets eliment

// let arr = [2,8,5,9,10];

// let largest = arr[0]
// let secLargest = arr[0]
// for (let index = 0; index < arr.length; index++) {
//   if (arr[index]>largest) {
//     secLargest = largest
//     largest = arr[index]
//   } else if (arr[index]>secLargest&& arr[index]!== largest)
//     secLargest = arr[index]
    
// }
// console.log(secLargest);


//  que 6 find second minum eliment

// let arr = [ 10,4,7,8,9];
// let lastEliment = arr[0];
// let secLast = arr[0];
// for (let index = 0; index < arr.length; index++) {
//    if (arr[index]<lastEliment) {
    
//     secLast = lastEliment
//     lastEliment = arr[index]


//    } else if (arr[index]<secLast&& arr[index]!==lastEliment) {
//      secLast = arr[index]
//    }
   
    
// }
// console.log(secLast);

// que 7 even odd

// let arr = [ 2,5,9,20,7]

// for (let index = 0; index < arr.length; index++) {
   
//     if (arr[index]%2===0) {
//         console.log("even"+ arr[index]);
        
//     }else if (arr[index]%2!==0) {
//         console.log("odd"+ arr[index]);
        
//     }
    
// }
// ques 8 POSITIVE NEGETIVE

// let arr = [2,-1,50,-3,70];
// for (let index = 0; index < arr.length; index++) {
//    if (arr[index]< 0) {
//     console.log(arr[index]);
    
//    }else if (arr[index]> 0) {
//     console.log(arr[index]);
    
//    }
  
   
    
// }
// ques 9 count 0
// let arr = [2,5,0,3,0,0,4];
// let count = 0;
// for (let index = 0; index < arr.length; index++) {
//   if (arr[index]===0) {
//     count++
    
//   }
  
    
// }

// que 10 reverse the arrays
// let arr = [2,6,9,3,6,0]

// for (let index = arr.length -1; index >=0; index--) {
  
//    console.log(arr[index]);
   
   
    
// }

// ques 11 aceending short 

// let arr = [2,0,5,3,12,10];
// for (let index = 0; index < arr.length; index++) {
//    for (let i = 0; i< arr.length -1 ; i++) {
//     if (arr[i]>arr[i+1]) {
//         let temp = arr[i]
//         arr[i] = arr[i +1]
//         arr[i+1] = temp
//     }
    
//    }
    
// }
// console.log(arr);

// let arr = [ 2,4,5,3];

// let fact = 1;
// for (let index = 0; index < arr.length; index++) {
//     fact = fact * arr[index]
    
// }
// console.log(fact);

// let btn=()=>{
//   name = "bhai"
//   age = "20"
//  localStorage.setItem("hello",name)
//  location.reload()
// }
// localStorage.getItem(name)
// let local = document.getElementById("local")
// local.innerHTML = name