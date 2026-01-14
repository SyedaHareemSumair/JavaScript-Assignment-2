//         Q1

var a=11;
console.log(++a - 1)
console.log(a++)
console.log(--a - 1)
console.log(a-- - 2)












//  //        Q2

 var a = 2, b = 1;
        console.log("--a:", --a);  
        console.log("--a - --b:", --a - --b);
        console.log("--a - --b + ++b:", --a - --b + ++b);
        console.log("--a - --b + ++b + b--:", --a - --b + ++b + b--);

//                Q3

var userName = prompt("enter your name");
console.log(userName)

//           Q6

var subject1 = prompt("Enter first subject name:");
var subject2 = prompt("Enter second subject name:");
var subject3 = prompt("Enter third subject name:");


var totalMarksPerSubject = 100;


var marks1 = prompt("Enter obtained marks for " + subject1);
var marks2 = prompt("Enter obtained marks for " + subject2);
var marks3 = prompt("Enter obtained marks for " + subject3);


marks1 = Number(marks1);
marks2 = Number(marks2);
marks3 = Number(marks3);


var totalMarks = totalMarksPerSubject * 3;
var obtainedMarks = marks1 + marks2 + marks3;
var percentage = (obtainedMarks / totalMarks) * 100;
console.log(percentage)

