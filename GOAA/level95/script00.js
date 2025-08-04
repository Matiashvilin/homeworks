
let users = [
    { name: "Giorgi", age: 21 },
    { name: "Nino", age: 17 },
    { name: "Luka", age: 18 },
    { name: "Ana", age: 15 },
    { name: "Dato", age: 25 }
  ];
  

  function filterAdults(userList) {
    return userList.filter(user => user.age >= 18);
  }
  

  let adults = filterAdults(users);
  
  console.log("სრულად ყველა მომხმარებელი:", users);
  console.log("მხოლოდ სრულწლოვანი მომხმარებლები (18+):", adults);
  