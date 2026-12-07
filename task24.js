let yearsOfExperience = 4;
let performanceScore = 82;
let attendancePercent = 94;
let completedProjects = 6;

if (
    yearsOfExperience < 0 ||
    performanceScore < 0 ||
    performanceScore > 100 ||
    attendancePercent < 0 ||
    attendancePercent > 100 ||
    completedProjects < 0
) {
    console.log("Invalid employee record data.");
} else {
    if (
        yearsOfExperience >= 2 && performanceScore >= 75 && attendancePercent >= 90 && completedProjects >= 5) {
        console.log("Employee is eligible for promotion!");

        if (performanceScore > 90) {
            console.log("Promotion Level: Senior Promotion");
        } else if (performanceScore > 80) {
            console.log("Promotion Level: Team Leader Promotion");
        } else {
            console.log("Promotion Level: Junior Promotion Eligible");
        }
    } else {
        console.log("Not eligible for promotion yet. Criteria not met.");
    }
}