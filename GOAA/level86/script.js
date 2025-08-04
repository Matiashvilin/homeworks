
let word = "sun";


let language = prompt("გთხოვთ შეიყვანოთ ენა (ქართული, ინგლისური, ფრანგული):").toLowerCase();

function translateWord(lang) {
  switch (lang) {
    case "ქართული":
      console.log("სიტყვა ქართულად: მზე");
      break;
    case "ინგლისური":
      console.log("სიტყვა ინგლისურად: sun");
      break;
    case "ფრანგული":
      console.log("სიტყვა ფრანგულად: soleil");
      break;
    default:
    
      console.log("ასეთი ენა არ მოიძებნა. სცადეთ თავიდან.");
      let newLang = prompt("გთხოვთ ხელახლა შეიყვანოთ ენა (ქართული, ინგლისური, ფრანგული):").toLowerCase();
      translateWord(newLang);
  }
}


translateWord(language);
