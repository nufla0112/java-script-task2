let purchaseAmount = 42000;
let customerType = "Premium"; // "Regular" or "Premium"
let isMember = true; // true or false

let discountRate = 0;

if (purchaseAmount <= 0) {
    console.log("Invalid purchase amount.");
} else {
    if (purchaseAmount > 50000) {
        discountRate = 0.15;
    } else if (purchaseAmount > 25000) {
        discountRate = 0.10;
    } else if (purchaseAmount > 10000) {
        discountRate = 0.05;
    }

    // Extra 5% for Premium members
    if (customerType === "Premium" && isMember === true) {
        discountRate = discountRate + 0.05;
    }

    let discountAmount = purchaseAmount * discountRate;
    let finalBill = purchaseAmount - discountAmount;

    console.log("Purchase Amount: LKR " + purchaseAmount);
    console.log("Total Discount (" + (discountRate * 100) + "%):  " + discountAmount);
    console.log("Final Bill: " + finalBill);
}