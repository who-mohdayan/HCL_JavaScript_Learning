
// ==========================================
// STEP 1: FUNCTION DECLARATIONS & HOISTING
// ==========================================

// Calling functions before declaration
var addition = add(20, 10);
var subtraction = subtractNumbers(20, 10);
var multiplication = multiplyNumbers(20, 10);
var division = divideNumbers(20, 10);

console.log("STEP 1: Function Declarations");
console.log("Addition:", addition);
console.log("Subtraction:", subtraction);
console.log("Multiplication:", multiplication);
console.log("Division:", division);

// Function declarations
function add(a, b) {
    return a + b;
}

function subtractNumbers(a, b) {
    return a - b;
}

function multiplyNumbers(a, b) {
    return a * b;
}

function divideNumbers(a, b) {
    return a / b;
}


// ==========================================
// STEP 2: FUNCTION EXPRESSIONS
// ==========================================

console.log("\nSTEP 2: Function Expressions");

const subtract = function(a, b) {
    return a - b;
};

const multiply = function(a, b) {
    return a * b;
};

const divide = function(a, b) {
    return b === 0 ? "Cannot divide by zero" : a / b;
};

// Calling after initialization
console.log("Subtraction:", subtract(20, 10));
console.log("Multiplication:", multiply(20, 10));
console.log("Division:", divide(20, 10));

// Calling before initialization would cause ReferenceError:
// console.log(subtract(20, 10));


// ==========================================
// STEP 3: VAR, LET AND CONST
// ==========================================

console.log("\nSTEP 3: var, let and const");

var result1 = add(10, 20);
let result2 = subtract(20, 10);
const result3 = multiply(10, 20);

console.log("var result:", result1);
console.log("let result:", result2);
console.log("const result:", result3);

// Reassignment
result1 = 100;
result2 = 200;

// result3 = 300; // TypeError: Assignment to constant variable

console.log("After reassignment:");
console.log("var:", result1);
console.log("let:", result2);
console.log("const:", result3);

// Redeclaration examples:
// var result1 = 500; // Allowed
// let result2 = 500; // SyntaxError in the same scope
// const result3 = 500; // SyntaxError in the same scope


// ==========================================
// STEP 4: VARIABLE HOISTING AND TDZ
// ==========================================

console.log("\nSTEP 4: Variable Hoisting");

// Experiment A: var
console.log("var x:", x);
var x = 100;

// Experiment B: let
// Uncomment separately to test:
// console.log(y);
// let y = 200;
// ReferenceError: Cannot access 'y' before initialization

// Experiment C: const
// Uncomment separately to test:
// console.log(z);
// const z = 300;
// ReferenceError: Cannot access 'z' before initialization


// ==========================================
// STEP 5: FINAL SMART CALCULATOR
// ==========================================

console.log("\n================================");
console.log("       SMART CALCULATOR");
console.log("================================");

const calculatorName = "Smart Calculator";

let firstNumber = 20;
let secondNumber = 10;

// Addition uses Function Declaration
// Function declaration is defined below,
// but can be called before its declaration.

var additionResult = additionFunction(firstNumber, secondNumber);

// Function Expressions
const subtractionFunction = function(a, b) {
    return a - b;
};

const multiplicationFunction = function(a, b) {
    return a * b;
};

const divisionFunction = function(a, b) {
    if (b === 0) {
        return "Error: Division by zero is not allowed";
    }
    return a / b;
};

// Calling expressions after initialization
let subtractionResult = subtractionFunction(firstNumber, secondNumber);
let multiplicationResult = multiplicationFunction(firstNumber, secondNumber);
let divisionResult = divisionFunction(firstNumber, secondNumber);

// Display results
console.log("Calculator:", calculatorName);
console.log("First Number:", firstNumber);
console.log("Second Number:", secondNumber);

console.log("-------------------------------");

console.log("Addition:", additionResult);
console.log("Subtraction:", subtractionResult);
console.log("Multiplication:", multiplicationResult);
console.log("Division:", divisionResult);

console.log("================================");

// Function Declaration
function additionFunction(a, b) {
    return a + b;
}


// ==========================================
// STEP 6: CONCEPT CHECK
// ==========================================

console.log("\nSTEP 6: Concept Check");

console.log("1. Function Declaration is a named function defined using function keyword.");
console.log("2. Function Declaration supports hoisting.");
console.log("3. Function Expression is assigned to a variable.");
console.log("4. Function Expressions cannot be safely called before initialization.");
console.log("5. var is hoisted and initialized with undefined.");
console.log("6. let and const are hoisted but remain in the TDZ until initialization.");
console.log("7. TDZ means Temporal Dead Zone.");
console.log("8. ReferenceError occurs when accessing an unavailable variable.");
console.log("9. TypeError occurs when an operation is performed on an inappropriate value.");
