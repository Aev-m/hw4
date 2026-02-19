input = prompt("Please enter a number between 1 and 100: ")

num = Number.parseInt(input)

if (!isNaN(num) && num >= 1 && num <= 100 && input !== ""){
    console.log(`Thank you! You entered ${num}, a valid number`);
}
else{
    console.log(`Sorry, ${input} is not a valid entry.`);
}
