// Exercise 1

var mathResult = 3 + 5 * (10 / 2) - (8 - 4);
console.log(mathResult);

// Excerise 2

var projectIdentifier = "COMP484";

// This fails to reassign the variable "projectIdentifier" because Javascript is case-sensitive.
// To properly reassign an already established variable, you must use the same lettering. 
ProjectIdentifier = "JS_Advance";

projectIdentifier = "JS_Advance";

// Exercise 3

var courseDescription = "The course is interactive and inolves 'scripting' logic.";

// Exercise 4

var errorMessage = "An internal server error occured: \"Access Denied\"";
console.log(errorMessage);

// Exercise 5

var valueA = 10;
var valueB = "4";

    var resultSubtraction = valueA - valueB;
    var resultMultiplication = valueA * valueB;

    console.log(resultSubtraction);
    console.log(resultMultiplication);

    console.log(typeof resultSubtraction);
    console.log(typeof resultMultiplication);

// Set 2
// Excerise 6

var unassignedVar;
var explicitNull = null;

console.log(unassignedVar);
console.log(explicitNull);

console.log(typeof unassignedVar);

// This returns an object becasue of an old bug when Javascript was first implemented.
// When setting a variable as null, the binary representation with the 000 type tag.
// The bug has never been fixed to not break already existing code.
console.log(typeof explicitNull);

// Excercise 7

var isBlocking = true;
console.log(typeof isBlocking);

isBlocking = "true";
console.log(typeof isBlocking);

// Excerise 8
 
// var 1value; Variables cannot start with a number, but are allowed after. In this case oneValue would be better.
// var one value; Variables cannot have spaces inbetween the variable naming. Instead using underscores instead of spaces would be better
// var |value; Variables cannot have special characters other than "_" and "$"

// Excersie 9

var counterValue = 50;
counterValue/=5;
counterValue-=3;
console.log(counterValue);

// Excercise 10

var x = 10;

    var y_post = x++;
    console.log(x); // 11
    console.log(y_post); // 10

    x = 10;

        var z_pre = ++x;
        console.log(x); // 11
        console.log(z_pre); // 11

        // x++ returns the intial value, then increments
        // ++x increments first, then returns the final value

// Set 3
// Excerise 11

var testNumber = 0;
var testBoolean = false;

    if(testNumber == testBoolean) {
        console.log("testNumber and testBoolean are loosely equal");
    }

    // Since it is loose equality with double "==", false is treated as the same as 0.

// Excerise 12

var versionA = 10.0;
var versionB = "10.0";

    if(versionA !== versionB) {
        console.log("versionA and versionB are not strictly equal")
    }     
    else {
        console.log("versionA and versionB are strictly equal")
    }

// Excerise 13

var isLoggedIn = true;
var isSubscriber = true;
var isTrialExpired = false;

    if((isLoggedIn && isSubscriber) || (isLoggedIn && !isTrialExpired)) {
        console.log("Access granted");
    }
    else {
        console.log("Access denied");
    }

// Excercise 14

var conditionA = false;
var conditionB = true;

    if(conditionA || conditionB) {
        if(conditionA && conditionB) {
            console.log("XOR Fail");
        }
        else {
            console.log("XOR Success");
        }
    }
    else {
        console.log("XOR Fail");
    }

// Excerise 15

var scriptLoadType = "deferred";
var loadStatus;


    if(scriptLoadType === "deferred") {
        loadStatus = "Non-blocking";
    }
    else {
        loadStatus = "Potentially blocking";
    }

var loadStatusTernary = (scriptLoadType === "deferred") ? "Non-blocking" : "Potentially blocking";

// Excercise 16

/* Function Name: calculateRenderTime
   Purpose: To calculate the time taken to parse HTML and execute JavaScript
*/

function calculateRenderTime() {
    // Code for the calculations would go in here.
}

// Excercise 17

var date = new Date()

var monthNum = date.getMonth() + 1;
var dayNum = date.getDate();
var yearNum = date.getYear();

var fullDate = monthNum + "/" + dayNum + "/" + yearNum;
console.log(fullDate);

// Excercise 18

var val1 = 20;
var val2 = "5";

var sumResult = val1 + val2;
var diffResult = val1 - val2;

console.log(sumResult);
console.log(diffResult);

// + is different because it can add numbers and also strings instead of turning them into numbers like the other
// operands. In this case, 5 is literally being added to the end of 20, making it 205

// Excercise 19

var dataInput = 484;

    if((typeof dataInput) === "number") {
        console.log("Input is numeric");
    }
    else {
        dataInput = true;
        console.log(typeof dataInput);
    }

// Excerise 20

/*
    If this code is placed in <head> without the "defer" and "async" attributes, it will lead to an error becasue
    it will try to load elements that havent been loaded in yet, causing an error.
*/
var injectText = "Interactive Layer Loaded";
document.body.innerHTML = "<h1>" + injectText + "</h1>";

