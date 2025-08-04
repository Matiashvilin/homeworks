

const fruits = new Map();


fruits.set('ვაშლი', 'წითელი');
fruits.set('ბანანი', 'ყვითელი');
fruits.set('მატეხი', 'მწვანე');


fruits.delete('ბანანი');


console.log(fruits.has('ბანანი')); 
console.log(fruits.has('ვაშლი'));  


for (const [fruit, color] of fruits) {
  console.log(`${fruit}: ${color}`);
}
