let hour = prompt("შეიყვანეთ საათი (0-დან 23-მდე):");
hour = Number(hour);

if (hour >= 6 && hour < 12) {
  console.log("ეს არის დილა.");
} else if (hour >= 12 && hour < 18) {
  console.log("ეს არის შუადღე.");
} else if (hour >= 18 && hour < 24) {
  console.log("ეს არის საღამო.");
} else if (hour >= 0 && hour < 6) {
  console.log("ეს არის ღამე.");
} else {
  console.log("გთხოვთ შეიყვანოთ სწორი საათი (0-დან 23-მდე).");
}
