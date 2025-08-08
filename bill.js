function calculateBill(bill) {
    let totalAmount = 0;
    let billItemsArr = [];
  
    bill.billItems.forEach(billItem => {
      // Find the menu item from menu array
      const menuItem = menu.find(m => m.id === billItem.id);
      if (!menuItem) return;
  
      let pricePerPiece = menuItem.rate;
  
      // Apply discount first
      if (billItem.discount.isInPercent) {
        pricePerPiece -= (billItem.discount.rate / 100) * pricePerPiece;
      } else {
        pricePerPiece -= billItem.discount.rate;
      }
  
      // Apply each tax/charge on the discounted price
      menuItem.taxes.forEach(tax => {
        if (tax.isInPercent) {
          pricePerPiece += (tax.rate / 100) * pricePerPiece;
        } else {
          pricePerPiece += tax.rate;
        }
      });
  
      // Round price per piece to 2 decimal places
      pricePerPiece = Number(pricePerPiece.toFixed(2));
  
      // Calculate total for this item
      let totalItemAmount = pricePerPiece * billItem.quantity;
      totalItemAmount = Number(totalItemAmount.toFixed(2));
  
      // Add to overall bill amount
      totalAmount += totalItemAmount;
  
      // Push formatted string into billItems array
      billItemsArr.push(
        `${menuItem.itemName}@${menuItem.rate} x ${billItem.quantity} = ${totalItemAmount.toFixed(2)}`
      );
    });
  
    totalAmount = Number(totalAmount.toFixed(2));
    return [totalAmount, billItemsArr];
  }
  