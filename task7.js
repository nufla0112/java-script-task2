let accountBalance = 50000;
let withdrawAmount = 1000;
let accountStatus = "active";
let dailyLimit = 20000;
let remainingBalance = accountBalance - withdrawAmount;

if(accountStatus == "active")
{
    if(withdrawAmount > 0 && withdrawAmount <= dailyLimit && withdrawAmount <= accountBalance)
    {
        
        if(remainingBalance < 1000)
        {

            console.log("Warning: Your account balance is low");
        }
        else
        {
            console.log("Withdrawal successful");
            console.log("Remaining balance: " + remainingBalance);
        }
    }
    else
    {
        if(withdrawAmount <= 0)
        {
            console.log("Withdrawal failed: Invalid amount");
        }

        if(withdrawAmount > dailyLimit)
        {
            console.log("Withdrawal failed: Amount exceeds daily limit");
        }

        if(withdrawAmount > accountBalance)
        {
            console.log("Withdrawal failed: Insufficient funds");
        }
    }
}
else
{
    console.log("Withdrawal failed: Account is inactive");
}