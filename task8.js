let age = 28;
let monthlySalary = 20000;
let existingLoanPayments = 30000;
let requestedLoan = 200000;

let maxAllowedPayments = monthlySalary * 0.40;

if (age < 21 || age > 60) {
    console.log("Loan Rejected: Applicant age must be between 21 and 60.");

} else if (monthlySalary < 50000) {
    console.log("Loan Rejected: Monthly salary must be at least LKR 50,000.");

} else if (existingLoanPayments > maxAllowedPayments) {
    console.log("Loan Rejected: Existing loan payments exceed 40% of your monthly salary."
    );

} else if (requestedLoan <= 0) {
    console.log("Loan Rejected: Invalid requested loan amount.");

} else {
    console.log("Loan Approved");

    if (monthlySalary > 150000) {
        console.log("Loan Tier: Premium");

    } else if (monthlySalary > 75000) {
        console.log("Loan Tier: Standard");

    } else {
        console.log("Loan Tier: Basic");
    }
}