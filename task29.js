let price1 = 1500;
let qty1 = 2;

let price2 = 4200;
let qty2 = 2;

let price3 = 950;
let qty3 = 3;

let membership = "Premium"; // "Regular" or "Premium"
let paymentMethod = "Card"; // "Cash" or "Card"

if (
    price1 < 0 || qty1 < 0 ||
    price2 < 0 || qty2 < 0 ||
    price3 < 0 || qty3 < 0
) {
    console.log("Invalid product price or quantity.");
} else {
    let total1 = price1 * qty1;
    let total2 = price2 * qty2;
    let total3 = price3 * qty3;

    let subtotal = total1 + total2 + total3;
    let discountRate = 0;

    if (subtotal > 10000) {
        discountRate = 0.10;
    } else if (subtotal > 5000) {
        discountRate = 0.05;
    }

    if (membership === "Premium") {
        discountRate = discountRate + 0.05;
    }

    let discountAmount = subtotal * discountRate;
    let finalBill = subtotal - discountAmount;
    let cardCharge = 0;

    if (paymentMethod === "Card") {
        cardCharge = finalBill * 0.02;
        finalBill = finalBill + cardCharge;
    }

    let mostExpensive = "Product 1 (LKR " + price1 + ")";

    if (price2 > price1 && price2 >= price3) {
        mostExpensive = "Product 2 (LKR " + price2 + ")";
    } else if (price3 > price1 && price3 > price2) {
        mostExpensive = "Product 3 (LKR " + price3 + ")";
    }

    console.log("Product 1 Total:" + total1);
    console.log("Product 2 Total: " + total2);
    console.log("Product 3 Total: " + total3);
    console.log("Subtotal: LKR " + subtotal);
    console.log("Discount (" + discountRate * 100 + "%):" + discountAmount);
    console.log("Card Charge: " + cardCharge);
    console.log("Final Bill:" + finalBill);
    console.log("Most Expensive Product: " + mostExpensive);
}