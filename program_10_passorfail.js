function checkResult() {
  let marks = Number(prompt("Enter student marks:"));

  if (marks >= 40) {
    alert("Student Passed");
    console.log("10. Student Passed");
  } else {
    alert("Student Failed");
    console.log("10. Student Failed");
  }
}
checkResult();