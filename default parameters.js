//defalut parameters():-allow you to set a default value for a 
// function parameter if no value is passed.
//syntax:function functionName(parameter = defaultValue)
function greet(name = "Guest") {
    console.log("Hello " + name);
}
greet("Bhavya"); 
greet();      

//Return statement():-send a value back from a function
//Syntax():-function functionName() {  return value;   }
function subtract(a, b) {
    return a - b;
}
let result = subtract(9, 4);
console.log(result);   

//named functions:-A Named Function is a function that has a name.
//syntax():-function functionName(parameters) {  code  }
function greets(name) {
    return "Welcome " + name;
}
console.log(greets("Hyderabad"));

//Anonymous Function():-No name
//function(parameters) {  code  }
let greet1 = function(name) {
    return "Hello " + name;
};

console.log(greet1("Oppty"));

//Function expression:- Afunction is stored inside a variable
//syntax:let variableName = function(parameters) {  code  }
let multiply = function(a, b) {
    return a * b;
};
console.log(multiply(3, 4));

// Arrow Function is a short and modern way to write functions in JavaScript.
//syntax:let functionName = (parameters) => { code  };
let greet2 = (name) => {
    return "Hello " + name;
};
console.log(greet2("oppty"));

//Immediately Invoked Function Expression (IIFE):An IIFE is a function that:is created and runs immediately No need to call it separately
//(function() { code })();
(function() {
  console.log("Telangana State");
})();
//with parameters:
(function(name) {
    console.log("Hello " + name);
})("Telangana state");

//call back function:A function that is passed as an argument
//  to another function and is executed later
//syntax:-function mainFunction(callback) { callback();}
function add(a, b, callback) {
    let result = a + b;
    callback(result);
}
function show(result) {
    console.log(result);
}
add(2, 8, show); 

//Constructor Function:A Constructor Function is used to create 
// multiple objects with the same properties and methods.
//By convention, name starts with a capital letter
//Called using the new keyword.
function Car(brand, color) {
    this.brand = brand;
    this.color = color;
    this.show = function() {
        console.log("Car: " + this.brand + ", Color: " + this.color);
    }
}
let car1 = new Car("Toyota", "Red");
let car2 = new Car("Honda", "Blue");
car1.show(); 
car2.show(); 

//Async Function:-An async function is a function that always returns a Promise
//It allows you to write asynchronous code (like API calls, timers) 
//in a synchronous style using await.
//syntax:async function functionName() {  code  }
// Async function
async function greet4() {
    return "Hello Oppty Tech Pvt Ltd";
}
greet4().then(message => console.log(message));

//Generator Function:-is a function that can pause its execution and resume later
//It produces a sequence of values one by one.
//Defined using function* (star *)
//Uses yield to return values
//syntax:function* functionName() {  yield value1; yield value2; // ...}
function* colors() {
    yield "Red";
    yield "Blue";
    yield "Green";
}
let colorGen = colors();
console.log(colorGen.next().value); 
console.log(colorGen.next().value); 
console.log(colorGen.next().value); 

//Recursive Function:-function that calls itself to solve a problem
//Usually used when a problem can be broken into smaller sub-problems
//syntax:-function functionName(parameters) {
//     if(condition) {
//         return something; // base case
//     } else {
//         return functionName(somethingElse); // recursive call
//     }
// }
function factorial(n) {
    if (n === 0) {
        return 1; 
    } else {
        return n * factorial(n - 1);
    }
}
console.log(factorial(6)); 

//Higher-Order Function:Take another function as an argument (callback)
//Return a function
// 1. Function as argument
// function higherOrder(callback) {
//     callback();
// }

// // 2. Function returning a function
// function returnsFunction() {
//     return function() {
//         console.log("Hello from returned function");
//     }
// }
function sayHello() {
    return function(name) {
        console.log("Hello " + name);
    };
}
let greet5 = sayHello();  
greet5("WonderLA");   

//Nested Function:is a function inside another function.
//The inner function can access variables of the outer function.
//Useful for organizing code and encapsulation.
//syntax:function outerFunction() {
//     function innerFunction() {
//         // code
//     }
//     innerFunction(); // call inner function
// }
function showFruits() {
    let Fruits = ["PINEAPPLE", "Apple", "Mango"];

    function printFruits() {
        for (let color of Fruits) {
            console.log(color);
        }
    }
    printFruits();
}
showFruits();

//Pure function:Always returns the same output for the same input
//Does not change anything outside the function (no side effects)
//syntax:-function functionName(input) { code return output; }
function doubleChocolates(n) {
    return n * 2;
}
console.log(doubleChocolates(3)); 
console.log(doubleChocolates(3)); 

//default parameter function:-A Default Parameter Function is a function where
//  parameters have default values.
//If you don’t pass a value, the function uses the default value.
// function functionName(parameter = defaultValue) {
//     // code
// }
function giveChocolates(chocolates = 5) {
    console.log("You got " + chocolates + " chocolates");
}
giveChocolates(10);
giveChocolates();    

//A Rest Parameter Function allows a function
//  to accept multiple arguments as an array.
//Denoted by ... before the parameter name
//Useful when you don’t know how many arguments will be passed
//syntax:-function functionName(...parameterName) {
    // parameterName is an array }
function sum(...numbers) {
    let total = 0;
    for (let num of numbers) {
        total += num;
    }
    return total;
}
console.log(sum(1, 2, 3));      
console.log(sum(5, 10, 15, 20)); 



// 1. Storing in Variable
let greetUser = function() {
    console.log("Hello User");
};
greetUser();

// 2. Callback Function
setTimeout(function() {
    console.log("Executed after 2 seconds");
}, 2000);

// 3. Event Handler (Browser only)
document.body.addEventListener("click", function() {
    console.log("Body Clicked");
});

// 4. Self Invoking (IIFE again)
(function() {
    console.log("Self Invoked Again");
})();