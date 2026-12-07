let customerAge = 25;
let numberOfDays = 8;
let roomType = "Deluxe"; // "Standard", "Deluxe", or "Luxury"
let availableRooms = 3;
let membership = "Premium"; // "Regular" or "Premium"

if (customerAge < 18) {
    console.log("Booking rejected: Customer must be 18 or above.");

} else if (availableRooms <= 0) {
    console.log("Booking rejected: Sorry, no rooms are currently available.");

} else if (numberOfDays <= 0) {
    console.log("Booking rejected: Number of days must be at least 1.");

} else {
    let dailyRate = 0;

    if (roomType === "Standard") {
        dailyRate = 5000;
    } else if (roomType === "Deluxe") {
        dailyRate = 8000;
    } else if (roomType === "Luxury") {
        dailyRate = 15000;
    }

    if (dailyRate === 0) {
        console.log("Invalid room type selected.");
    } else {
        let baseCost = dailyRate * numberOfDays;
        let discountRate = 0;

        if (membership === "Premium") {
            discountRate = discountRate + 0.10;
        }

        if (numberOfDays > 7) {
            discountRate = discountRate + 0.05;
        }

        let discountAmount = baseCost * discountRate;
        let finalPayment = baseCost - discountAmount;

        console.log(
            "Room Booked: " + roomType + " for " + numberOfDays + " days"
        );
        console.log(
            "Total Discount (" + discountRate * 100 + "%): " + discountAmount);

        console.log("Final Payment:  " + finalPayment);
    }
}