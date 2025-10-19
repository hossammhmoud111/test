
var num = prompt("enter your numper")
x=num
for (var i = 0; i <= x; i++) {
  if (i % 2 === 0) {
    console.log(i)
  }
}
// ///////////////////////////////////
var salary=prompt("enter your salary")
m=salary

if (salary >= 17000) {
  console.log("Wealthy")
} else if (salary >= 9000){
  console.log("Rich")
} else {
  console.log("Mashia be elsatr")
}
// /////////////////////////////////////////////////////
var totalSubjects = 6;
var totalMarks = 0;


for (var m = 1; m <= totalSubjects; m++) {
   var mark = prompt("pleas enter your deg subject " + m + ":")
  totalMarks += mark
}


var percentage = (totalMarks / (totalSubjects * 100)) * 100;

 console.log("Percentage: " + percentage.toFixed() + "%");

if (percentage >= 85) {
  console.log("Excellent");
} else if (percentage >= 75) {
  console.log("Very Good");
} else if (percentage >= 65) {
  console.log("Good");
} else if (percentage >= 50) {
  console.log("Pass");
} else {
  console.log("Fail");
}
// ///////////////////////////////////////////////////////////////////

var num1 = parseInt(prompt("enter your nomper1:"))
var num2 = parseInt(prompt("enter your numper2:"))

var sum = num1 + num2
var multiply = num1 * num2

console.log("Odd numbers from " + sum + " to " + multiply + ":")

for (var s = sum; s <= multiply; s++) {
  if (s % 2 !== 0) { 
    console.log(s)
  }
}
// ///////////////////////////////////////////////////////////
var allproducts=document.querySelectorAll(".products li")

var div=document.querySelector("#content")
var button=document.querySelector("#showprice") 

var totleprice=0


allproducts.forEach(function(item){
item.onclick=function(){
   div.innerHTML+=item.textContent

   if(div.innerHTML !=""){
      button.style.display="block"
      button.style.backgroundColor="red"
   }
   
    totleprice += +(item.getAttribute("price"))
}
})

button.onclick=function(){
   console.log(totleprice)
}