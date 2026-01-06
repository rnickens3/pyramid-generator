# Pyramid Generator
Generates pyramid based on user pattern, number of rows, and if inverted.
Assignment provided by FreeCodeCamp.org

## User Stories
1. You should have a function named pyramid that takes three arguments.
2. The first argument should be a string representing the pattern character to repeat in your pyramid.
3. The second argument should be an integer representing the number of rows in the pyramid.
4. The third argument should be a Boolean value.
5. The pyramid function should return a string in which the pattern character is repeated and arranged to form a pyramid having the vertex facing upwards when the third argument is false.
6. When the third argument is true the pyramid should have the vertex facing downwards.
7. The vertex row should have a single pattern character, and each other row should have two pattern characters more than the previous one.
8. Each row should start with a number of spaces sufficient to put the center character of each row in the same column and there should not be any spaces at the end of each row.
9. The pyramid should start and end with a newline character.

## Tools & Languages Used
* Javascript

## Features
* Pattern: Input any character to see it used to create a pyramid
* Rows: Input a number for the size of the pyramid.
* IsInverted: True or false to invert how the pyramid is constructed.

## Concepts Learned
* Conditional (ternary) operator: condition ? valueIfTrue : valueIfFalse
* One-line for loop sytax: for (....) [only one line of simple code goes here];
* Loops inside loops inside loops...
* "\n" makes a new line in a string like the enter key

## Examples
```
JavaScript

function pyramid(pattern, rows, isInverted) {
  let result = "\n";

  for (let i = 0; i < rows; i++) {
    let rowIndex = isInverted ? rows - 1 - i : i;
    let row = "";

    let spaces = rows - rowIndex - 1;
    for (let j = 0; j < spaces; j++) row += " ";

    let patterns = rowIndex * 2 + 1;
    for (let k = 0; k < patterns; k++) row += pattern;

    row += "\n";
    result += row;
  }
  return result;
}

pyramid("o", 4, false) // "\n   o\n  ooo\n ooooo\nooooooo\n"

```

## How to Run
1. Clone the repository
2. Run the script using Node.js or import the function into any JS file
