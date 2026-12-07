let vehicleType = "Car";
let speedLimit = 60;
let actualSpeed = 85;
let previousViolations = 2;

if (speedLimit <= 0 || actualSpeed < 0 || previousViolations < 0) {
    console.log("Invalid input values.");
} else {
    console.log("Vehicle Type: " + vehicleType);

    if (actualSpeed <= speedLimit) {
        console.log("Speed is within the limit. No fine.");
    } else {
        let excessSpeed = actualSpeed - speedLimit;
        let fine = 0;

        if (excessSpeed <= 10) {
            fine = 1000;
        } else if (excessSpeed <= 20) {
            fine = 2000;
        } else {
            fine = 5000;
        }

        console.log("Exceeded speed limit by " + excessSpeed + " km/h.");
        console.log("Traffic Fine: LKR " + fine);
    }

    if (previousViolations > 3) {
        console.log("Warning: High Risk Driver");
    }
}