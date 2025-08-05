/** Problem 05 - ( PH Email Generator )  */
var student = { name: "jhankar", roll: 1014, department: "cse" };
//write your code here

var nameValue = student.name;
var rollvalue = student.roll;
var departmentValue = student.department;
var value = nameValue + rollvalue + "." + departmentValue + "@ph.ac.bd";
console.log(value);
