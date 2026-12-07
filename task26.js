let passengerAge = 20;
let ticketClass = "Economy"; // "Economy", "Business", or "First Class"
let travelDistance = 1200; // in km
let isStudent = true;

if (passengerAge < 0 || travelDistance <= 0) {
    console.log("Invalid passenger age or travel distance.");
} else {
    let ratePerKm = 0;

    if (ticketClass === "Economy") {
        ratePerKm = 15;
    } else if (ticketClass === "Business") {
        ratePerKm = 30;
    } else if (ticketClass === "First Class") {
        ratePerKm = 50;
    }

    if (ratePerKm === 0) {
        console.log("Invalid ticket class selected.");
    } else {
        let basePrice = travelDistance * ratePerKm;
        let discountRate = 0;

        if (passengerAge < 12) {
            discountRate = discountRate + 0.20;
        }

        if (isStudent === true) {
            discountRate = discountRate + 0.10;
        }

        const discountAmount = basePrice * discountRate;
        let finalPrice = basePrice - discountAmount;

        if (travelDistance > 1000) {
            finalPrice = finalPrice + 2000;
        }

        
        console.log("Base Price:" + basePrice);
        console.log("Discount (" + discountRate * 100 + "%):" + discountAmount);
        console.log("Final Ticket Price:" + finalPrice);
    }
}