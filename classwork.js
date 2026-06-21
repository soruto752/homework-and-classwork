function chores() {
  let choresCompletionNumber = 10;
  if (choir < 10) {
    reward = "peperoni pizza"; // you did not declear the variable
  } else {
    reward = "1 sweet and biscuit";
  }
  console.log(chores());
}

function exam() {
  let exam = 90;
  if (score < 76) {
    promotion = "pass"; // you did not declear the variable
  } else {
    promotion = "fail";
  }
  console.log(exam());
}

function alarmar() {
  let clockTime = 5.5;
  if (time < 6.0) {
    alarm = "GOOD MORNING"; // you did not declear the variable
  } else alarm = "good afternoon";
  console.log(clockTime());
}
