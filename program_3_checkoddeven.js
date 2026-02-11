function checkOddEven() {
  let number = Number(prompt("Enter a number:"));

  if (number % 2 === 0) {
    alert("Even number");
    console.log("3. Even number");
  } else {
    alert("Odd number");
    console.log("3. Odd number");
  }
}
checkOddEven();