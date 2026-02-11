function positiveDifference() {
  let a = Number(prompt("Enter first number:"));
  let b = Number(prompt("Enter second number:"));

  let difference = Math.abs(a - b);

  alert("Positive Difference: " + difference);
  console.log("4. Positive Difference:", difference);
}
positiveDifference();
