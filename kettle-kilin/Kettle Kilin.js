var week = [12, 7, 0, 15, 9];

function totalPieces(pieces) {
    var piecesCount = 0

    for(var piecesPosition = 0; piecesPosition < pieces.length; piecesPosition++){
        piecesCount+= pieces[piecesPosition]
    }

    return piecesCount
}

function kilnLoads(totals, capacity) {
    var totalLoads = 0;
    var loaded = 0;
    
    while(loaded < totals){
        loaded+= capacity
        totalLoads++
    }

    return totalLoads;
}

function firstDaysTotal(pieces, days) {
    var daysTotal = 0;
    
    for(var daysCount = 0; daysCount < days; daysCount++){
        daysTotal+= pieces[daysCount]
    }

    return daysTotal;
}

console.log(totalPieces(week));
console.log(totalPieces([]));
console.log(kilnLoads(totalPieces(week), 10));
console.log(kilnLoads(40, 10));
console.log(kilnLoads(0, 10));
console.log(firstDaysTotal(week, 3));
console.log(firstDaysTotal(week, 5));
console.log(firstDaysTotal(week, 0));