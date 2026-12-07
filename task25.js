let correctUsername = "admin_user";
let correctPassword = "Password@123";

let enteredUsername = "admin_user";
let enteredPassword = "Password@123";

let accountStatus = "active"; // "active" or "locked"
let failedAttempts = 1;

if (accountStatus !== "active") {
    console.log("Login failed: Your account is currently inactive or locked.");
} else if (failedAttempts >= 3) {
    console.log("Account locked: Too many failed login attempts.");
} else {
    if (
        enteredUsername === correctUsername &&
        enteredPassword === correctPassword
    ) {
        console.log("Welcome, " + enteredUsername + "!");
    } else {
        failedAttempts = failedAttempts + 1;
        console.log("Login failed: Incorrect username or password.");

        if (failedAttempts >= 3) {
            console.log("Alert: Account is now locked due to 3 failed attempts.");
        } else {
            console.log("Remaining attempts: " + (3 - failedAttempts));
        }
    }
}