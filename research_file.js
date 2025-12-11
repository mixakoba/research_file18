console.log(5 > 3);
console.log(5 < 3);
console.log(5 >= 5);
console.log(10 <= 20);
console.log(7 == "7");
console.log(7 === "7");
console.log(7 != "7");
console.log(7 !== "7");
console.log("apple" > "banana");
console.log("2" > "12");
console.log("Z" > "A");
console.log(null == undefined);
console.log(null === undefined);
console.log(NaN == NaN);
console.log(isNaN(NaN));
console.log(0 == false);
console.log(0 === false);

let x = 10;
let y = 20;
console.log(x < y);
console.log(x > y);
console.log(x === y);
console.log(x !== y);
console.log(typeof x == typeof y);

if (5 > 3) {
    console.log("5 is greater than 3");
}

if (10 < 5) {
    console.log("This won't run");
} else {
    console.log("10 is not less than 5");
}

let age = 18;
if (age >= 18) {
    console.log("Adult");
} else {
    console.log("Minor");
}

let temperature = 30;
if (temperature > 30) {
    console.log("Hot day");
} else if (temperature < 15) {
    console.log("Cold day");
} else {
    console.log("Moderate day");
}

let score = 85;
if (score >= 90) {
    console.log("A Grade");
} else if (score >= 80) {
    console.log("B Grade");
} else {
    console.log("C or below");
}

let name = "John";
if (name.length > 5) {
    console.log("Long name");
} else {
    console.log("Short name");
}

let number = 0;
if (number) {
    console.log("Truthy");
} else {
    console.log("Falsy");
}

let loggedIn = true;
if (loggedIn) {
    console.log("Welcome!");
} else {
    console.log("Please login");
}

let a = 5;
let b = 10;
console.log(a < b && b > 8);
console.log(a > b || b > 8);
console.log(!(a > b));

let isMember = true;
let hasCoupon = false;
if (isMember || hasCoupon) {
    console.log("Discount applied");
} else {
    console.log("No discount");
}

let isVerified = true;
let isPaidUser = true;
if (isVerified && isPaidUser) {
    console.log("Access granted");
}

let password = "secret";
if (password.length > 5 && password !== "password") {
    console.log("Strong enough");
} else {
    console.log("Weak password");
}

let light = "green";
if (light === "green") {
    console.log("Go");
} else if (light === "yellow") {
    console.log("Slow down");
} else {
    console.log("Stop");
}

let points = 75;
if (points > 50) {
    if (points > 80) {
        console.log("High Score");
    } else {
        console.log("Average Score");
    }
} else {
    console.log("Low Score");
}

let temperature2 = 25;
if (temperature2 >= 20 && temperature2 <= 30) {
    console.log("Perfect weather");
}