// JavaScript Exercises
// Name: Racheal Kobusinge

// QUESTION 1: A2 – String Methods
let name = "aline";

console.log(
    name.length,
    name.toUpperCase(),
    name[0],
    name.at(-1)
);

// QUESTION 2: B1 – If / Else
function decision(marks) {
    if (marks >= 70) {
        return "Competent";
    } else {
        return "Not yet competent";
    }
}

console.log(decision(70));
console.log(decision(69));

// QUESTION 3: C1 – For Loop

// Numbers from 1 to 10
for (let i = 1; i <= 10; i++) {
    console.log(i);
}

// Even numbers from 2 to 20
for (let i = 2; i <= 20; i += 2) {
    console.log(i);
}