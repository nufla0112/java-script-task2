let vehicleType = "Car"; // "Bike", "Car", or "Van"
let rentalDays = 7;
let customerAge = 21;
let hasValidLicense = true;

if (customerAge < 21 || hasValidLicense !== true) {
    console.log(
        "Rental rejected: Customer must be 21 or older and hold a valid driving license."
    );
} else if (rentalDays <= 0) {
    console.log("Rental rejected: Rental days must be greater than zero.");
} else {
    let dailyRate = 0;

    if (vehicleType === "Bike") {
        dailyRate = 2000;
    } else if (vehicleType === "Car") {
        dailyRate = 5000;
    } else if (vehicleType === "Van") {
        dailyRate = 8000;
    }

    if (dailyRate === 0) {
        console.log("Invalid vehicle type selected.");
    } else {
        const totalCost = dailyRate * rentalDays;
        let discount = 0;

        if (rentalDays > 15) {
            discount = totalCost * 0.20;
        } else if (rentalDays > 7) {
            discount = totalCost * 0.10;
        }

        let finalCost = totalCost - discount;


        console.log("Discount Applied:" + discount);
        console.log("Total Rental Cost:" + finalCost);
    }
}