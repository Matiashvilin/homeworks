
let names = [
    "Giorgi Bibilashvili",
    "Nino Beridze",
    "Luka Kapanadze",
    "Ana Gelashvili",
    "Dato Mchedlishvili",
    "Sopho Gvaramia"
  ];
 
  function getInitialsList(nameList) {
    return nameList.map(fullName => {
      let [first, last] = fullName.split(" ");
      return `${first[0].toUpperCase()}.${last[0].toUpperCase()}`;
    });
  }
  

  let initials = getInitialsList(names);
  
  console.log("სრული სია:", names);
  console.log("ინიციალები:", initials);
  