let currentStock = 125;
let minStockLevel = 40;
let sellingPrice = 1100;
let supplierPrice = 1000;
let availableBudget = 80000;

if (
    currentStock < 0 ||
    minStockLevel < 0 ||
    sellingPrice <= 0 ||
    supplierPrice <= 0 ||
    availableBudget < 0
) {
    console.log("Invalid inventory or pricing values.");
} else {
    let profitPerUnit = sellingPrice - supplierPrice;
    let profitMarginPercent = (profitPerUnit / sellingPrice) * 100;

    console.log(
        "Expected Profit per Unit: " + profitPerUnit);
   

    if (profitMarginPercent < 10) {
        console.log( "Warning: Low Profit Margin (" + profitMarginPercent.toFixed(2) + "%)");
           
    }

    if (currentStock < minStockLevel) {
        let qtyNeeded = 100 - currentStock;
        let purchaseCost = qtyNeeded * supplierPrice;

        console.log(
            "Stock is below minimum! Need to order " + qtyNeeded + " units.");
       
        console.log(
            "Estimated Purchase Cost:" + purchaseCost);
   

        if (availableBudget >= purchaseCost) {
            console.log("Budget is sufficient. Proceed with purchase order.");
        } else {
            console.log("Insufficient budget. Short by LKR " + (purchaseCost - availableBudget));
                
           
        }
    } else {
        console.log("Stock level is healthy. No restock needed right now.");
    }
}