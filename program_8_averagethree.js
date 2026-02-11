function averageThree() {
  let n1 = Number(prompt("Enter first number:"));
  let n2 = Number(prompt("Enter second number:"));
  let n3 = Number(prompt("Enter third number:"));

  let average = (n1 + n2 + n3) / 3;

  alert("Average: " + average);
  console.log("8. Average:", average);
}
averageThree();