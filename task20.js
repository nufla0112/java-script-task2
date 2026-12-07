let packageName = "Web Family Plus";
let dataUsageGB = 72;
let monthlyLimitGB = 100;

if (dataUsageGB < 0 || monthlyLimitGB <= 0) {
    console.log("Invalid data usage or package limit.");
} else {
    let usagePercent = (dataUsageGB / monthlyLimitGB) * 100;


    console.log("Data Used: " + dataUsageGB + " GB (" + usagePercent + "%)");


    if (dataUsageGB > monthlyLimitGB) {
        let extraGB = dataUsageGB - monthlyLimitGB;
        let extraCharge = extraGB * 100;

        console.log("Status: Critical warning - Package limit exceeded!");
        console.log("Extra Usage: " + extraGB + " GB");
        console.log("Additional Charge: LKR " + extraCharge);

    } else {
        if (usagePercent > 80) {
            console.log("Status: Critical warning");
        } else if (usagePercent >= 50) {
            console.log("Status: Warning");
        } else {
            console.log("Status: Normal");
        }
       
    }
    
}