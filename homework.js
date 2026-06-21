let age = 20;
let message = age >= 18 ? "Old enough to vote" : "Too young to vote";
console.log(message);

let price = 10;
let discount = price ? 0.2 : 0;
console.log(discount);

let passwordLength = 6;
let status = passwordLength >= 8 ? "Valid" : "Too Short";
console.log(status);

let cartTotal = 75;
let shippingCost = cartTotal >= 50 ? 0 : 9.99;
console.log(shippingCost);

let choresCompletionNumber = 10;
if (choresCompletionNumber < 10) {
  reward = "peperoni pizza"; // you did not declear the variable
} else {
  reward = "1 sweet and biscuit";
  console.log(reward);
}

let exam = 90;
if (exam < 76) {
  promotion = "pass"; // you did not declear the variable
} else {
  promotion = "fail";
  console.log(promotion);
}

let clockTime = 5.5;
if (clockTime > 6.0) {
  alarm = "GOOD afternoon"; // you did not declear the variable
} else {
  alarm = "good morning";
  console.log(alarm);
}

let gamepoints = 100;
if (gamepoints < 30) {
  answer = " Game Over";
} else {
  answer = "Keep playing!";
  console.log(answer);
}

let moneypaid = 151000;
if (moneypaid < 150000) {
  //gb
  allowance = "Please renew you subscription.";
} else {
  allowance = "Play the movie!";
  console.log(allowance);
}

let x = 5;

x == 8; // equals false
x != 8; // equals true
console.log(x);

let y = 5;
y > 3; // equals true
console.log(y);

let z = 5;
z >= 5;
console.log();

let w = 13;
w <= 10;
console.log(w);

let a = 5;
x === 5;
console.log(a);

let lightColor = "green";

switch (lightColor) {
  case "red":
    console.log("Stop!");
    break;
  case "yellow":
    console.log("Slow down.");
    break;
  case "green":
    console.log("Go!"); // This one runs!
    break;
  default:
    console.log("Traffic light is broken.");
}

let place = 1;

switch (place) {
  case 1:
    console.log("Gold Medal!"); // This one runs!
    break;
  case 2:
    console.log("Silver Medal!");
    break;
  case 3:
    console.log("Bronze Medal!");
    break;
  default:
    console.log("Thanks for playing!");
}

let grade = "A";

switch (grade) {
  case "A":
    console.log("Excellent job!"); // This one runs!
    break;
  case "B":
    console.log("Great work!");
    break;
  case "C":
    console.log("Good effort.");
    break;
  default:
    console.log("Keep studying!");
}

let weather = "snowing";

switch (weather) {
  case "raining":
    console.log("Read a book inside.");
    break;
  case "sunny":
    console.log("Go to the park!");
    break;
  case "snowing":
    console.log("Build a snowman!"); // This one runs!
    break;
  default:
    console.log("Check the weather later.");
}

let animal = "cat";

switch (animal) {
  case "dog":
    console.log("Woof!");
    break;
  case "cat":
    console.log("Meow!"); // This one runs!
    break;
  case "cow":
    console.log("Moo!");
    break;
  default:
    console.log("Unknown animal sound.");
}

let hasBrushedTeeth = true;
let hasPutOnPyjamas = true;

console.log(hasBrushedTeeth && hasPutOnPyjamas);

let carTotal = 15;
let isVipMember = true;

// Only one needs to be true
console.log(carTotal >= 20 || isVipMember); // Prints: true

let isDoorLocked = true;

// !true becomes false
console.log(!isDoorLocked); // Prints: false (The door is NOT open)

let heightInInches = 45;
let hasTicket = true;

// Must be over 48 inches AND have a ticket
console.log(heightInInches > 48 && hasTicket); // Prints: false

let isRaining = true;
let isSnowing = false;

// At least one must be true
console.log(isRaining || isSnowing); // Prints: true
