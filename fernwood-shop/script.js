var featuredPlant = "Snake Plant";
var shopOpen = true;
var soldOut = document.querySelectorAll("#plants .sold-out").length;
var plantCount = document.querySelectorAll("#plants .plant").length;
var stockCount = plantCount - soldOut;

document.getElementById("featured").innerHTML = "Featured Plant: " + featuredPlant;

if (shopOpen){
    document.getElementById("status").innerHTML = "Open Today";
    document.getElementById("status").style.color = "green";
} else {
    document.getElementById("status").innerHTML = "Closed Today";
    document.getElementById("status").style.color = "red";
}

for(outCount = 0; outCount <= soldOut - 1; outCount++){
    document.querySelectorAll("#plants .sold-out")[outCount].style.color = "grey";
}

document.getElementById("stock-count").innerHTML = "Plants in stock: " + stockCount;

function markOnSale(position){
    
    if (position <= plantCount - 1){
        return document.querySelectorAll("#plants .plant")[position].innerHTML = document.querySelectorAll("#plants .plant")[position].innerHTML + " - ON SALE"
    } else {
        return console.log("No plant at this position");
    }
}

markOnSale(2)