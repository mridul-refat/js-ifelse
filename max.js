const num1 = 11;
const num2 = 46;
const num3 = 9;

if (num1 > num2 && num1 > num3) {
    console.log("Max is: ", num1);
} 
else if (num2 > num1 && num2 > num3) {
    console.log("Max is: ", num2);
} 
else if (num3 > num1 && num3 > num2) {
    console.log("Max is: ", num3);
} 
else {
    console.log("equal");
}