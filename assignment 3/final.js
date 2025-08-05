/** Problem -01 ( Divide the Asset ) */
var area = 800;
//write your code here
var equalShare = area / 2;
console.log(equalShare);

/** Problem -02 ( Cycle or Laptop ) */
var money = 10000;
//write your code here
if (money >= 25000) {
  console.log("Laptop");
} else if (money >= 10000) {
  console.log("Cycle");
} else {
  console.log("Chocolate");
}

/** Problem -03 ( Medicine Planner ) */
var lastDay = 11;
//write your code
for (var i = 1; i <= lastDay; i++) {
  if (i % 3 === 0) {
    console.log(i + " - medicine");
  } else {
    console.log(i + " - rest");
  }
}

/** Problem 04 - (Delete / Store) */
var fileName = "pdfData.jpg";
//write your code here
if (fileName.includes("#")) {
  console.log("Store");
} else if (fileName.includes(".pdf")) {
  console.log("Store");
} else if (fileName.includes(".docx")) {
  console.log("Store");
} else {
  console.log("Delete");
}

/** Problem 05 - ( PH Email Generator )  */
var student = { name: "jhankar", roll: 1014, department: "cse" };
//write your code here

var nameValue = student.name;
var rollvalue = student.roll;
var departmentValue = student.department;
var value = nameValue + rollvalue + "." + departmentValue + "@ph.ac.bd";
console.log(value);

/** Problem 06 :  (Current Salary )  */
var experience = 30;
var startingSalary = 45000;
//write your code here
for (var i = 1; i <= experience; i++) {
  startingSalary = startingSalary + (startingSalary * 5) / 100;
}
console.log(startingSalary.toFixed(2));
