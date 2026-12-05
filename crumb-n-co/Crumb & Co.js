var todaysOrders = [12, 30, 8, 45, 20];

function dayTotal (orders) {
    var ordersTotal = 0;
    var loopLength = 0 ;
    while (loopLength < orders.length) {
        ordersTotal+= orders[loopLength];
        loopLength++;
        
        
      }
    return ordersTotal;
   
}

function bigOrders (orders, minimum) {
    var loopLength = 0;
    var minimumOrders = 0;
    while (loopLength < orders.length) {
        if (orders[loopLength] >= minimum) {
            minimumOrders++;
        }
     loopLength++;
    }
    
    
    return minimumOrders;
}

function batchesNeeded (orders, batch) {
    var baked = 0
    var batches = 0
    var messageBatch = "batches"
    
    
    if (batch >= 1) {
    while (baked < orders) {
        baked+= batch
        batches++
        }
    }
    
    if (batches === 1){
        var messageBatch = "batch"
    }
    
    
    return  batches
    
    
}


console.log(dayTotal(todaysOrders))
console.log(dayTotal([]))
console.log(bigOrders(todaysOrders, 20))
console.log(bigOrders(todaysOrders, 50))
console.log(batchesNeeded(50, 12))
console.log(batchesNeeded(48, 12))
console.log(batchesNeeded(0, 12))