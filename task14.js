let availableStock = 12;
let requestedQuantity = 9;
let productPrice = 15000;

if (availableStock === 0) {
    console.log("Out of Stock");
} else if (requestedQuantity <= 0 || productPrice <= 0) {
    console.log("Invalid input: Quantity and price must be positive.");
} else if (requestedQuantity > availableStock) {
    console.log("Order rejected: Requested quantity exceeds available stock.");
} else {
    let remainingStock = availableStock - requestedQuantity;
    let totalPrice = requestedQuantity * productPrice;

   
    console.log("Total Price: " + totalPrice);
    console.log("Remaining Stock: " + remainingStock);

    if (remainingStock < 5) {
        console.log("Low Stock Alert");
    }

    if (totalPrice > 100000) {
        console.log("Notice: High-value order requires manager approval.");
    }
}