let basicSalary = 180000;
let overtimeHours = 12;
let employeeCategory = "Senior";

if (basicSalary < 0 || overtimeHours < 0) {
    console.log("Invalid input: Salary and overtime hours cannot be negative.");
} else {
    const overtimePay = overtimeHours * 500;

    let allowance = 0;
    if (basicSalary > 100000) {
        allowance = basicSalary * 0.20;
    }

    let grossSalary = basicSalary + overtimePay + allowance;

    let tax = 0;
    if (grossSalary > 200000) {
        tax = grossSalary * 0.10;
    }

    let netSalary = grossSalary - tax;


    console.log("Gross Salary: " + grossSalary);
    console.log("Tax Deducted: " + tax);
    console.log("Net Salary:  " + netSalary);
}