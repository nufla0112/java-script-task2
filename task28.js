let attendancePercent = 72;
let assignmentPercent = 85;
let examFeePaid = false;
let accountStatus = "active"; // "active" or "inactive"

if (
    attendancePercent >= 75 &&
    assignmentPercent >= 80 &&
    examFeePaid === true &&
    accountStatus === "active"
) {
    console.log("Eligible: You are allowed to sit for the online examination.");
} else {
    console.log("Not eligible for the examination. Reasons:");

    if (attendancePercent < 75) {
        console.log(
            "- Attendance is below 75% (Current: " + attendancePercent + "%)."
        );
    }

    if (assignmentPercent < 80) {
        console.log( "- Assignment completion is below 80% (Current: " + assignmentPercent + "%).");
           
    }

    if (examFeePaid !== true) {
        console.log("- Examination fee has not been paid.");
    }

    if (accountStatus !== "active") {
        console.log("- Student account is not active.");
    }
}