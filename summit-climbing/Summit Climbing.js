var minAge = 8;
var youthMax = 16;
var youthPrice = 16;
var regPrice = 22;
var rentalPrice = 8;
var bookingFee = 3;
var codeLimit = 3;
var totalSale = 0;
var youngMemberDiscount = 2;

function priceCalc(age, isMember, hasGear) {
    var price = 0;
    var rental = rentalPrice;
    var booking = bookingFee;

    if (age < youthMax && isMember === true){
        price = (youthPrice)- youngMemberDiscount;
    } else if (age < youthMax){
        price = youthPrice;
    } else {
        price = regPrice;
    }  

    if (isMember === true || hasGear === false){
        rental = 0;
    }
    
    if (isMember === true){
        booking = 0;
    }

    return (price + rental + booking)    
}



function climberCheck (name, age, member, gear){
    var frontName = name.slice(0, 1);
    frontName = frontName.toUpperCase();
    var endName = name.slice(1);
    endName = endName.toLowerCase();
    var fullName = frontName + endName;
    var passCode = name.slice(0,codeLimit);
    passCode = passCode.toUpperCase();
    var fullCode = passCode + "-" + age;
    var membership = member.toLowerCase();
    var geared = gear.toLowerCase();
    var isMember = false;
    var hasGear = false;
    
    if (membership === "yes"){
        isMember = true;
    }

    if (geared === "yes"){
        hasGear = true;
    }

    var totalCost = priceCalc(age, isMember, hasGear)

    if (age < minAge){
        totalSale += 0;
    } else {
        totalSale += totalCost;
    }

    var youngMessage = "Sorry, climbers must be at least " + minAge + ".";
   
    var regMessage = "Name: " + fullName +
                    "\nCode: " + fullCode +
                    "\nTotal: $" + totalCost;

    var chalkMessage = "Name: " + fullName +
                    "\nCode: " + fullCode +
                    "\nTotal: $" + totalCost +
                    "\nFree chalk bag included.";

    if (age < minAge){
        return youngMessage;
    } else if (isMember === true || age < youthMax){
        return chalkMessage;
    } else {
        return regMessage;
    }
}   

var nameA = prompt("What is your name?");
var ageA = prompt("How old are you?");
var memberA = prompt("Are you a member? Yes/No");
var gearA = prompt("Are you getting gear? Yes/No");

var climberA = climberCheck(nameA, ageA, memberA, gearA);
alert(climberA);

var nameB = prompt("What is your name?");
var ageB = prompt("How old are you?");
var memberB = prompt("Are you a member? Yes/No");
var gearB = prompt("Are you getting gear? Yes/No");

var climberB = climberCheck(nameB, ageB, memberB, gearB);
alert(climberB) ;

var nameC = prompt("What is your name?");
var ageC = prompt("How old are you?");
var memberC = prompt("Are you a member? Yes/No");
var gearC = prompt("Are you getting gear? Yes/No");

var climberC = climberCheck(nameC, ageC, memberC, gearC);
alert(climberC);

var nameD = prompt("What is your name?");
var ageD = prompt("How old are you?");
var memberD = prompt("Are you a member? Yes/No");
var gearD = prompt("Are you getting gear? Yes/No");

var climberD = climberCheck(nameD, ageD, memberD, gearD);
alert(climberD);
    
alert("Today's total is $" + totalSale);