let name = prompt('enter your name');
while(name===null || name.trim()===''){
  name=prompt('please enter your name')
}

let birthYear = prompt("Enter your birth year:");

while (
  birthYear === null ||
  birthYear.trim() === "" ||
  isNaN(birthYear) ||
  Number(birthYear) > new Date().getFullYear()
) {
  birthYear = prompt("Please enter a valid birth year:");
}

 let age = new Date().getFullYear() - birthYear ;
document.write(`Name: ${name} <br>`);
document.write(`Birth year: ${birthYear} <br>`);
document.write(`Age: ${age}`);