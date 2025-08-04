
new Promise((resolve) => {
  resolve(2);
})
.then(result => {
  return result * 2;  
})
.then(result => {
  return result * 3;  
})
.then(result => {
  return result * 4; 
})
.then(finalResult => {
  console.log('საბოლოო შედეგი:', finalResult); 
});
