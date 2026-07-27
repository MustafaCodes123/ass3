// ===============================
// Task 1 - Greeting User
// ===============================

let userName = "Ali Khan";
let userAge = 20;

console.log("Welcome " + userName + "!");
console.log("Name:", userName);
console.log("Age:", userAge);


// ===============================
// Task 2 - Student Grade
// ===============================

function checkGrade(marks) {

    if (marks >= 80) {

        console.log(marks + " : A Grade");

    } else {

        if (marks >= 70) {

            console.log(marks + " : B Grade");

        } else {

            if (marks >= 60) {

                console.log(marks + " : C Grade");

            } else {

                if (marks >= 50) {

                    console.log(marks + " : Pass");

                } else {

                    console.log(marks + " : Fail");

                }

            }

        }

    }

}

checkGrade(85);
checkGrade(72);
checkGrade(64);
checkGrade(55);
checkGrade(40);


// ===============================
// Task 3 - Even Numbers
// ===============================

console.log("\nEven Numbers:");

for (let i = 1; i <= 50; i++) {

    if (i % 2 === 0) {

        console.log(i);

    }

}


// ===============================
// Task 4 - Reverse Counting
// ===============================

console.log("\nReverse Counting:");

let num = 10;

while (num >= 1) {

    console.log(num);

    num--;

}


// ===============================
// Task 5 - Array Operations
// ===============================

let names = ["Ali", "Ahmed", "Sara", "Zain"];

names.push("Fatima");

names.shift();

names.unshift("Usman");

names.pop();

console.log("\nFinal Array:");
console.log(names);


// ===============================
// Task 6 - Slice and Splice
// ===============================

let numbers = [10, 20, 30, 40, 50, 60];

let newArray = numbers.slice(1, 4);

numbers.splice(2, 2);

console.log("\nSlice Array:");
console.log(newArray);

console.log("Original Array:");
console.log(numbers);


// ===============================
// Task 7 - Object
// ===============================

let student = {

    name: "Ali",
    age: 20,
    city: "Karachi",
    course: "Web Development"

};

console.log("\nStudent Name:", student.name);
console.log("Student City:", student.city);


// ===============================
// Task 8 - Array of Objects
// ===============================

let students = [

    {
        name: "Ali",
        marks: 80
    },

    {
        name: "Sara",
        marks: 92
    },

    {
        name: "Ahmed",
        marks: 65
    },

    {
        name: "Zain",
        marks: 50
    }

];


// Part A

let studentNames = students.map(function(student){

    return student.name;

});

console.log("\nStudent Names:");
console.log(studentNames);


// Part B

students.forEach(function(student){

    console.log(student.name + " scored " + student.marks + " marks.");

});


// ===============================
// Bonus Challenge
// ===============================

function findTopper(students){

    let topper = students[0];

    students.forEach(function(student){

        if(student.marks > topper.marks){

            topper = student;

        }

    });

    console.log("\nTopper: " + topper.name);
    console.log("Marks: " + topper.marks);

}

findTopper(students);