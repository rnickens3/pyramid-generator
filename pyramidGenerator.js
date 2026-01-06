/*
Assignment provided by FreeCodeCamp.org

Completed: January 6th, 2026
Program Description: Generates pyramid based on user pattern, number of rows, and if inverted.
Concepts Utlized: Concatenation, shorthand function syntax, loops inside of loops, creating new lines within strings.

User Stories:
1. You should have a function named pyramid that takes three arguments.
2. The first argument should be a string representing the pattern character to repeat in your pyramid.
3. The second argument should be an integer representing the number of rows in the pyramid.
4. The third argument should be a Boolean value.
5. The pyramid function should return a string in which the pattern character is repeated and arranged to form a pyramid having the vertex facing upwards when the third argument is false.
6. When the third argument is true the pyramid should have the vertex facing downwards.
7. The vertex row should have a single pattern character, and each other row should have two pattern characters more than the previous one.
8. Each row should start with a number of spaces sufficient to put the center character of each row in the same column and there should not be any spaces at the end of each row.
9. The pyramid should start and end with a newline character.

Review:
I learned a lot about function structure, and loops inside of loops. 
Mapping out a grid to fully understand what was happening in each row helped with the math.
I now understand the benefits to keeping a piece of paper or something on the side to fully understand what is happening in a program.
This is by far the hardest thing I have coded yet, and I learned a lot!
*/

function pyramid(pattern, rows, isInverted) {
  let result = "\n"; // Ensures that the first row pushes down one line.

  for (let i = 0; i < rows; i++) { // Creates individual rows that are concatenated below
    let rowIndex = isInverted ? rows - 1 - i : i; // Checks to see if rows should be shorter to longer, or longer to shorter. 
    let row = "";

    let spaces = rows - rowIndex - 1; // Spaces are calculated from the left, not the full line. 
    for (let j = 0; j < spaces; j++) row += " "; // Adds spaces to each row.

    let patterns = rowIndex * 2 + 1; // Patterns are calculated with the rowIndex. = 1, 3, 5, 7
    for (let k = 0; k < patterns; k++) row += pattern; // Concatenates patterns to each row.

    row += "\n";
    result += row;
  }
  return result;
}
