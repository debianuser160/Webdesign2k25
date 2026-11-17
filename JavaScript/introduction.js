document.title = 'Introduction To JavaScript';

console.log('Welcome to JavaScript');

// variables : var, let & const
// the values of var
// the values of let can be changed
// the values of const are always constant or cant be changed

let userName = 'John';
console.log(userName);

userName = 'Joshua';
console.log(userName);

userName = 30;
console.log(userName);

const gender = 'Male' 
console.log(gender)

/*gender = 'Female';
console.log(gender)*/

console.log("My name is " + userName + " and i'm a " + gender);

// console.log("Super" + 20);

console.log(`My name is ${userName}`);

// console.log("my name is ${userName}"); ${} can only be used with backticks (``)

userName = 'Dave';
let secondName = 'Frodd';

console.log("my name is " + userName + " " + secondName);

console.log(`My name is ${userName} ${secondName}`);