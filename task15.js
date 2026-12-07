let basicSalary = 100000;
let yearsOfService = 11;
let performanceRating = 3; // 1 to 5
let attendancePercent = 84;

if (
    basicSalary <= 0 ||
    yearsOfService < 0 ||
    performanceRating < 1 ||
    performanceRating > 5 ||
    attendancePercent < 0 ||
    attendancePercent > 100
) {
    console.log("Invalid employee data entered.");
} else {
    let bonusRate = 0;

    if (attendancePercent < 80) {
        console.log("Attendance is below 80%. No bonus awarded.");
    } else {
        if (yearsOfService > 10) {
            bonusRate = 0.20;
        } else if (yearsOfService > 5) {
            bonusRate = 0.10;
        }

        if (performanceRating === 5) {
            bonusRate = bonusRate + 0.10;

            if (attendancePercent > 95) {
                bonusRate = bonusRate + 0.05;
            }
        }
    }

    let totalBonus = basicSalary * bonusRate;
    let finalSalary = basicSalary + totalBonus;

    console.log(
        "Total Bonus (" +
        bonusRate * 100 +
        "%): LKR " +
        totalBonus.toFixed(2)
    );
    console.log("Final Salary:  " + finalSalary);
}