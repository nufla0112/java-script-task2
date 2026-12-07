let depositAmount = 100000;
let accountType = "Fixed Deposit"; // "Savings" or "Fixed Deposit"
let periodMonths = 18;

let annualRate = 0;
let isValid = true;

if (depositAmount < 10000) {
    console.log("Error: Minimum deposit amount is LKR 10,000.");
    isValid = false;
} else if (periodMonths <= 0) {
    console.log("Error: Deposit period must be greater than 0 months.");
    isValid = false;
} else {
    if (accountType === "Savings") {
        annualRate = 0.05;
    } else if (accountType === "Fixed Deposit") {
        if (periodMonths >= 24) {
            annualRate = 0.10;
        } else if (periodMonths >= 12) {
            annualRate = 0.08;
        } else if (periodMonths >= 6) {
            annualRate = 0.07;
        } else {
            console.log("Error: Fixed Deposit requires a minimum period of 6 months.");
            isValid = false;
        }
    } else {
        console.log("Error: Invalid account type.");
        isValid = false;
    }
}

if (isValid === true) {
    let interest = depositAmount * annualRate * (periodMonths / 12);
    let finalBalance = depositAmount + interest;

    console.log("Account Type: " + accountType);
    console.log("Annual Interest Rate: " + annualRate * 100 + "%");
    console.log("Interest Earned (" + periodMonths + " months):  " + interest);
    console.log("Final Balance:  " + finalBalance);
}