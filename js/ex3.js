const randomNumber = Math.floor(Math.random() * 100) + 1;
let attempts = 0;
let guess = 0;

console.log("Secret Number (for testing):", randomNumber);

while (guess !== randomNumber) {
    const input = prompt("Guess a number between 1 and 100:");
    guess = Number.parseInt(input);
    attempts++;
    if (guess < randomNumber) {
        console.log("Too low, guess again"); 
    } else if (guess > randomNumber) {
        console.log("Too high, guess again"); 
    } else if (guess === randomNumber) {
        console.log(`Correct! It took you ${attempts} attempts.`);
    } else {
        console.log("Invalid, try again");
    }
}
