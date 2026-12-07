let foodBill = 12000;
let customerType = "VIP"; // "Regular" or "VIP"
let paymentMethod = "Card"; // "Cash" or "Card"
let customerCount = 6;

if (foodBill <= 0 || customerCount <= 0) {
    console.log("Invalid bill amount or customer count.");
} else {
    let discountRate = 0;

    if (foodBill > 10000) {
        discountRate = 0.10;
    } else if (foodBill > 5000) {
        discountRate = 0.05;
    }

    if (customerType === "VIP") {
        discountRate = discountRate + 0.05;
    }

    if (customerCount > 5) {
        discountRate = discountRate + 0.05;
    }

    let discountAmount = foodBill * discountRate;
    let finalBill = foodBill - discountAmount;

    let serviceCharge = 0;

    if (paymentMethod === "Card") {
        serviceCharge = finalBill * 0.02;
        finalBill = finalBill + serviceCharge;
    }

    console.log("Original Bill:" + foodBill);
    console.log("Total Discount (" +discountRate * 100 + "%):  " +  discountAmount);
    console.log("Card Service Charge: " + serviceCharge);
    console.log("Final Bill:  " + finalBill);
}