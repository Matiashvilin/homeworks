

const animals = new Map();


animals.set('ძაღლი', 'ვაუფ');
animals.set('კატა', 'მიუ');
animals.set('ძროხა', 'მუუუ');
animals.set('ცხვარი', 'ბეე');
animals.set('ვირი', 'იაყ');



for (const [name, sound] of animals) {
  console.log(`${name} ამბობს: ${sound}`);
}
