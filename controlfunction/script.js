// Function to check Odd or Even
function checkNumber() {
    const number = document.getElementById('numberInput').value;
    const result = document.getElementById('result');

    if (number === "") {
        result.textContent = "Please enter a number!";
        result.style.color = "red";
        return;
    }

    if (number % 2 === 0) {
        result.textContent = `The number ${number} is Even.`;
        result.style.color = "green";
    } else {
        result.textContent = `The number ${number} is Odd.`;
        result.style.color = "orange";
    }
}

// Function to greet user
function greetUser(name) {
    const greeting = document.getElementById('greeting');
    greeting.textContent = `Hello, ${name}! Welcome.`;
    greeting.style.color = "#007bff";
}
