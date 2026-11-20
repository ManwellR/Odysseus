var waitList = ["Nguyen", "Okafor"];
var waitTime = 12;

function  joinWaitlist(name) {
    
    var position = waitList.length + 1 ;
    var waitCalc = (position - 1) * waitTime;
    var pushMessage = name + ", you're number " + position + " in line. Wait: about " + waitCalc + " minutes.";
    var alreadyMessage = name + " is already on the waitlist."; 
    
    

    if (!waitList.includes(name)){
        waitList.push(name);
        return pushMessage;
    } else {
        return alreadyMessage;
    }

}

function whoIsNumber(position) {
    var name = waitList[position - 1];
    var message = "Number " + position + ": " + name;
    var nobodyMessage = "Nobody is number " + position + " in line.";
    if (waitList.includes(name)){
        return message;
    } else {
       return nobodyMessage;
    }
    
}

function lastInLine() {
    var name = waitList[waitList.length - 1]
    var message = "Last in line: " + name;
    return message  
}

function cancelLast() {
    var name = waitList[waitList.length - 1];
    waitList.pop();
    var message = name + " left the waitlist."
    return message 
}

alert(joinWaitlist("Reyes"))
alert(joinWaitlist("Okafor"))
alert(joinWaitlist("Lindqvist"))
alert(whoIsNumber(2))
alert(whoIsNumber(9))
alert(lastInLine())
alert(cancelLast())
alert(lastInLine())
alert(joinWaitlist("Lindqvist"))
