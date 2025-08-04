

const attendees = ["Nino", "Saba", "Nino", "Davit", "Ana", "Davit", "Saba"];


const uniqueAttendees = new Set(attendees);


for (const person of uniqueAttendees) {
  console.log(`${person} ბილეთი შემოწმებულია ✅`);
}
