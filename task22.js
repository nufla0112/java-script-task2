const currentBalance = 250;
const rechargeAmount = 700;
const customerType = "Premium"; // "Regular" or "Premium"

if (rechargeAmount <= 0 || currentBalance < 0) {
    console.log("Invalid recharge amount or balance.");
} else {
    let bonusRate = 0;

    if (rechargeAmount > 1000) {
        bonusRate = 0.10;
    } else if (rechargeAmount > 500) {
        bonusRate = 0.05;
    }

    if (customerType === "Premium") {
        bonusRate = bonusRate + 0.05;
    }

    const bonusAmount = rechargeAmount * bonusRate;
    const finalBalance = currentBalance + rechargeAmount + bonusAmount;

    console.log("Recharge Successful:" + rechargeAmount);
        
    console.log("Bonus Earned (" + bonusRate * 100 + "%):" + bonusAmount);

    console.log("New Balance: " + finalBalance);
}