// document.getElementById("yo").innerHTML="laptop"
// document.getElementById("go").innerHTML=25%5
// document.getElementById("toy").style.color="blue"
// document.getElementById("toy").style.backgroundColor="green"
// document.getElementById("son").style.fontSize= "90px";
// document.getElementById("son").style.letterSpacing="20px";
// document.getElementById("son").style.color="grey"
// document.getElementById("son").style.border= "2px solid black";
// document.getElementById("son").style.display= "inline-block";
// document.getElementById("son").style.backgroundColor="black"
// document.getElementById("tim").innerHTML="google"
// document.getElementById("loop").innerHTML=55!==55

// alert("hello there")
// let storage= prompt("whats your name")
// console.log(storage)

function styleElement(id) {
  let element = document.getElementById(id);
  element.style.fontSize = "90px";
  element.style.letterSpacing = "20px";
  element.style.color = "grey";
  element.style.border = "2px solid black";
  element.style.display = "inline-block";
  element.style.backgroundColor = "black";
}
styleElement("son");
styleElement("yo");

// create a prompt that ask users four questions
// store this responses and display them in an alert
// also display the responses in html

let name = prompt("what is your name");
let age = prompt("how old are you");
let job = prompt("what do you do");
let color = prompt("what is your best color");
// alert(
//   "Wellcome " +
//     name +
//     " You are " +
//     age +
//     " Years old " +
//     "Your work is " +
//     job +
//     " your best color " +
//     color,
// );
alert(
  `Welcome ${name} . You are ${age} Years old. Your work is ${job}. Your best color ${color}`,
);

document.getElementById("output").innerHTML =
  "Name: " +
  name +
  "<br>" +
  "Age: " +
  age +
  "<br>" +
  "Job: " +
  job +
  "<br>" +
  "Color: " +
  color;
console.log(`${join} and ${sit} at camp Abeokuta`);

// console.log( ${name} ${age} ${job} ${color} )
