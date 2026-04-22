

// 1.An object stores a username. Convert the username to uppercase and check whether its length is greater than 6.
const obj = {
    userName: "Nishanth"
}
obj.userName = obj.userName.toUpperCase();
if (obj.userName.length > 6)
    console.log("User name has greater than 6 characters");

// 2.An object stores a number. Determine whether the number is less than 0.
const num = {
    Number: -10
}
if (num.Number < 0)
    console.log("Number is negative");
else
    console.log("Maybe the number is positive or zero");

// 3.An object stores two numbers. Find their difference and determine whether it is greater than 30.
const twoNumbers = {
    num1: 10,
    num2: 30
}
if (obj.num1 >= 0 && obj.num2 >= 0 && Math.abs(twoNumbers.num1 - twoNumbers.num2) > 30)
    console.log("Difference is greater than 30");
else
    console.log("Difference is not greater than 30");

// 4.An object stores three numbers. Find the largest number and determine whether it is greater than 200.
const threeNumbers = {
    num1: 20, num2: 100, num3: 201
}
if (Math.max(Math.max(threeNumbers.num1, threeNumbers.num2), threeNumbers.num3) > 200)
    console.log("Greatest number is greater than 200");
else
    console.log("Not an answer");


// 5.An object stores a sentence. Determine whether the sentence contains more than three vowels.
const sent = {
    sentence: "The Lion king"
}
let cnt = 0;
for (let i = 0; i < sent.sentence.length; i++) {
    let c = sent.sentence.charAt(i);
    if (c == 'a' || c == 'A' || c == 'e' || c == 'E' || c == 'i' || c == 'I' || c == 'o' || c == 'O' || c == 'u' || c == 'U')
        cnt++;
}
if (cnt > 3)
    console.log("Vowel is create than 3");
else
    console.log("Vowel is not greater than 3");