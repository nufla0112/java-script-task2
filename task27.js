let customerAge = 30;
let annualIncome = 2500000;
let coverageAmount = 1000000;
let previousClaims = 4;

if (customerAge <= 0 || annualIncome < 0 || coverageAmount <= 0 || previousClaims < 0) {
    console.log("Invalid customer or policy details.");
} else {
    let premiumRate = 0;

    if (customerAge < 25) {
        premiumRate = 0.15;
    } else if (customerAge <= 40) {
        premiumRate = 0.10;
    } else {
        premiumRate = 0.12;
    }

    if (previousClaims > 3) {
        premiumRate = premiumRate + 0.05;
    }

    if (annualIncome > 2000000) {
        premiumRate = premiumRate - 0.05;
    }

    let annualPremium = coverageAmount * premiumRate;

    console.log("Final Premium Rate: " + (premiumRate * 100)+ "%");
    console.log("Annual Insurance Premium:" + annualPremium);
}