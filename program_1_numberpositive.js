// 1. Check if number is positive
function checkPositive() {
  let num = Number(prompt("Enter a number:"));

  if (num > 0) {
    alert("Number is Positive");
    console.log("1. Number is Positive");
  } else if (num < 0) {
    alert("Number is Negative");
    console.log("1. Number is Negative");
  } else {
    alert("Number is Zero");
    console.log("1. Number is Zero");
  }
}
checkPositive();

