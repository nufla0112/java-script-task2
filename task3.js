let totalWorkingDays = 100;
let attendedDays = 92;
let assignmentPercentage = 85;

let attendancePercentage = (attendedDays / totalWorkingDays) * 100;

console.log("Attendance Percentage");

if (attendancePercentage >= 90 && assignmentPercentage >= 80) {
    console.log("Excellent");
}
else if (attendancePercentage >= 75) {
    if(assignmentPercentage >= 80) {
        console.log("eligible for examination");
 }
 else{
    console.log("not eligible for examination due to  assignment percentage");
 }


}
else if(attendancePercentage >= 60){
    console.log("warning");
} 
else{
    console.log("not eligible")
}

