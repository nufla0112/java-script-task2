let productPrice = 12000;
let quantity = 2;
let isPremiumMember = true; // true = Premium member, false = not Premium
let deliveryLocation = "Colombo";

if (quantity <= 0) {
    console.log("Order rejected: Invalid quantity.");
} else {
    let subtotal = productPrice * quantity;

    let deliveryFee = 0;
    if (subtotal > 20000) {
        deliveryFee = 0;
    } else {
        deliveryFee = 500;
    }

    let discount = 0;
    if (isPremiumMember === true) {
        discount = subtotal * 0.10;
    }

    let finalBill = subtotal - discount + deliveryFee;


    console.log("Subtotal:  " + subtotal);
    console.log("Discount:  " + discount);
    console.log("Delivery Fee:  " + deliveryFee);
    console.log("Final Bill:  " + finalBill);

    if (finalBill > 50000) {
        console.log("Manager approval required.");
    }
}