// Sample thresholds for simulation purposes only:
// Emergency: Oxygen < 90%, temperature >= 40°C,
//            heart rate > 130 or < 45 bpm
// High Priority: Oxygen <= 94%, temperature >= 38.5°C,
//                heart rate > 110, or elderly/infant with mild fever
// Normal Priority: All vital signs are within the sample ranges

let patientAge = 47;
let bodyTemp = 38.8; 
let heartRate = 115; // beats per minute
let oxygenLevel = 93; // percentage

if (patientAge < 0) {
    console.log("Invalid vital signs entered.");
} else {
    if (bodyTemp < 30 || bodyTemp > 45) {
        console.log("Invalid vital signs entered.");
    } else {
        if (heartRate <= 0) {
            console.log("Invalid vital signs entered.");
        } else {
            if (oxygenLevel < 0 || oxygenLevel > 100) {
                console.log("Invalid vital signs entered.");
            } else {
                if (
                    oxygenLevel < 90 ||bodyTemp >= 40 ||heartRate > 130 || heartRate < 45)
                   
                 {
                    console.log(
                        "Priority: EMERGENCY - Immediate medical attention required!"
                    );
                } else {
                    if (
                        oxygenLevel <= 94 || bodyTemp >= 38.5 || heartRate > 110)
                      
                    {
                        console.log("Priority: High Priority");
                    } else {
                        if (
                            (patientAge >= 65 || patientAge <= 5) &&  bodyTemp >= 37.8)
                          
                        {
                            console.log(
                                "Priority: High Priority (Age-related risk factor)"
                            );
                        } else {
                            console.log("Priority: Normal Priority");
                        }
                    }
                }
            }
        }
    }
}