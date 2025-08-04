// 1. შევქმნათ რენდომ რიცხვების სია (მაგ: 10 რიცხვი 1-100 შუალედში)
let numbers = [];
for (let i = 0; i < 10; i++) {
  numbers.push(Math.floor(Math.random() * 100) + 1);
}

console.log("სრული სია:", numbers);

function filterOddIndexAndValue(arr) {
  let result = [];

  for (let i = 0; i < arr.length; i++) {
    if (i % 2 !== 0 && arr[i] % 2 !== 0) {
      result.push(arr[i]);
    }
  }

  return result;
}


let filtered = filterOddIndexAndValue(numbers);

console.log("კენტი ინდექსის და კენტი მნიშვნელობის რიცხვები:", filtered);
