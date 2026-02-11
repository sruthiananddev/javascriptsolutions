function convertMeters() {
  let meters = Number(prompt("Enter meters:"));

  let centimeters = meters * 100;

  alert("Centimeters: " + centimeters);
  console.log("7. Centimeters:", centimeters);
}
convertMeters();