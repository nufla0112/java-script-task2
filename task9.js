let units = 125;
let bill = 0;

if (units < 0) {
    console.log("Invalid input: Electricity units cannot be negative.");
} else {
    if (units <= 30) {
        bill = units * 8;
    } else if (units <= 60) {
        bill = 30 * 8 + (units - 30) * 10;
    } else if (units <= 100) {
        bill = 30 * 8 + 30 * 10 + (units - 60) * 16;
    } else {
        bill = 30 * 8 + 30 * 10 + 40 * 16 + (units - 100) * 25;

        // If the usage exceeds 100 units, add a 10% surcharge
        const surcharge = bill * 0.10;
        bill = bill + surcharge;
    }

    console.log("Total Units Used: " + units);
    console.log("Final Electricity Bill:  " + bill);

    if (bill > 5000) {
        console.log("Alert: High Electricity Usage");
    }
}