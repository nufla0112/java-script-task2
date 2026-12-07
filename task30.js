let accountBalance = 50000;
const transactionType = "Transfer"; // "Deposit", "Withdraw", or "Transfer"
const transactionAmount = 12000;
const accountStatus = "active"; // "active" or "inactive"
const dailyTransactionCount = 2;

if (accountStatus !== "active") {
    console.log("Transaction Rejected: Account is inactive.");
} else if (transactionAmount <= 0) {
    console.log("Transaction Rejected: Amount must be greater than zero.");
} else {
    if (transactionType === "Deposit") {
        accountBalance = accountBalance + transactionAmount;

        console.log(
            "Deposit Successful! Added LKR " + transactionAmount);
        

        if (transactionAmount > 500000) {
            console.log(
                "Notice: Deposits above LKR 500,000 require bank verification."
            );
        }

        console.log("Updated Balance:" + accountBalance);
    } else if (transactionType === "Withdraw") {
        if (dailyTransactionCount >= 5) {
            console.log(
                "Transaction Rejected: Maximum 5 daily transactions reached."
            );
        } else if (transactionAmount > accountBalance) {
            console.log("Transaction Rejected: Insufficient balance.");
        } else {
            accountBalance = accountBalance - transactionAmount;

            console.log( "Withdrawal Successful! Withdrew LKR " +  
                transactionAmount);
               

            if (accountBalance < 1000) {
                console.log("Warning: Low balance! Remaining balance is below LKR 1,000.");
              
            }

            console.log("Updated Balance:" + accountBalance);
        }
    } else if (transactionType === "Transfer") {
        const transferFee = 100;
        const totalDeduction = transactionAmount + transferFee;

        if (totalDeduction > accountBalance) {
            console.log(
                "Transaction Rejected: Insufficient balance to cover transfer and LKR 100 fee."
            );
        } else {
            accountBalance = accountBalance - totalDeduction;

            console.log("Transfer Successful! Transferred LKR " + transactionAmount + " (Fee: LKR 100)");
               
            console.log("Updated Balance:" + accountBalance);
        }
    } else {
        console.log("Transaction Rejected: Invalid transaction type.");
    }
}