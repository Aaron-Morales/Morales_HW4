/* Tutorial 4 
Example 1 JavaScript code
*/

console.log("Morales's Output from Tutorial 4 Example 1");


/* Input Validation Example 1*/
const userInput = prompt("Please enter a number between 1-100:");
const parsedInput = parseInt(userInput);
if (!isNaN(parsedInput) && parsedInput >= 1 && parsedInput <= 100) {
    console.log(`Thank you! You entered: ${parsedInput}, a valid number`);
} else {
    console.log(`Sorry, ${userInput} is not a valid entry.`);
}

/* Functions Example 2 */
function arrayProperties(inputArray) {
    const length = inputArray.length;
    const firstElement = inputArray[0];
    const lastElement = inputArray[length - 1];
    
    return {
        Element: firstElement,
        lastElement: lastElement,
        length: length
    };
}

/** Example 3 - Guess a number between 1-100 */
function guessNumber() {
    const randomNumber = Math.floor(Math.random() * 100) + 1;
    let userGuess = 0;
    let attempts = 0;

    while (userGuess !== randomNumber) {
        userGuess = parseInt(prompt("Guess a number between 1-100:"));
        attempts++;
        if (userGuess < 1 || userGuess > 100 || isNaN(userGuess)) {
            console.log("Invalid input. Please enter a number between 1-100.");
        } else if (userGuess < randomNumber) {
            console.log("Too low, guess again.");
        } else if (userGuess > randomNumber) {
            console.log("Too high, guess again.");
        } else {
            console.log(`Correct! It took you ${attempts} attempts to guess the correct number ${randomNumber}.`);
        }
    }
}
