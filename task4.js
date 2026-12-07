let maths=76;
let science=83;
let english=95;
let familyMonthIncome=120000;

let totalMarks = maths + science + english;
let averageMarks = totalMarks / 3;

if(averageMarks >= 80 && familyMonthIncome <= 100000){
    console.log("100% scholarship");
}
else if(averageMarks >= 75 && familyMonthIncome <= 150000){
    console.log("50% scholarship");
}
else{
    console.log("rejected");
}
