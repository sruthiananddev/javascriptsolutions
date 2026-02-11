function checkVoting() {
  let age = Number(prompt("Enter your age:"));

  if (age >= 18) {
    alert("Eligible to vote");
    console.log("2. Eligible to vote");
  } else {
    alert("Not eligible to vote");
    console.log("2. Not eligible to vote");
  }
}
checkVoting();