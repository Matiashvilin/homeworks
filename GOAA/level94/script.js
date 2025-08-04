
let numbers = [];
for (let i = 0; i < 10; i++) {
  numbers.push(Math.floor(Math.random() * 100) + 1);
}

console.log("სრული სია:", numbers);


function getEvenNumbers(arr) {
  return arr.filter(num => num % 2 === 0);
}


function getOddNumbers(arr) {
  return arr.filter(num => num % 2 !== 0);
}


let evenNumbers = getEvenNumbers(numbers);
let oddNumbers = getOddNumbers(numbers);

console.log("ლუწი რიცხვები:", evenNumbers);
console.log("კენტი რიცხვები:", oddNumbers);
