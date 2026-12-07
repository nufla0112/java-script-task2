let mark1 = 90;
let mark2 = 90;
let mark3 = 90;

let total = mark1 + mark2 + mark3;
let average = total / 3;

console.log(total);
console.log(average);

if (mark1 < 0 || mark1 > 100 || mark2 < 0 || mark2 > 100 || mark3 < 0 || mark3 > 100) {
    console.log("Invalid marks");
}
else if (mark1 < 35 || mark2 < 35 || mark3 < 35) {
    console.log("Student has failed");
}
else if (average >= 75) {
    

    if (mark1 >= 90 && mark2 >= 90 && mark3 >= 90) {
        console.log("Excellent performance");
    }
    else{
      console.log("distinction");  
    }
}
else if (average >= 65) {
    console.log("credit");
}
else if (average >= 50) {
    console.log("pass");
}
else {
    console.log("fail");
}
