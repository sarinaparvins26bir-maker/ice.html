
// Welcome Message
window.addEventListener("load", function () {
    console.log("Welcome to Healthy Food Awareness Website!");

});

// Healthy Food Tips
const foodTips = [
    "Eat at least 5 portions of fruits and vegetables daily.",
    "Drink 8 glasses of water every day.",
    "Avoid junk food and sugary drinks.",
    "Eat whole grains for better digestion.",
    "Include protein-rich foods in your diet.",
    "Exercise regularly to stay healthy."
];

function showFoodTip() {
    const randomIndex = Math.floor(Math.random() * foodTips.length);

    alert("Healthy Food Tip:\n" + foodTips[randomIndex]);
}

// Healthy Food Quiz
function checkAnswer() {
    let answer = document.getElementById("answer").value;
    let result = document.getElementById("result");

    if (answer === "fruits") {
        result.innerHTML = "Correct! Fruits are rich in vitamins and minerals.";
        result.style.color = "green";
    } else {
        result.innerHTML = "Incorrect! Try again.";
        result.style.color = "red";
    }
}

// Contact Form Validation
function validateForm() {
    let name = document.getElementById("name").value;
    let email = document.getElementById("email").value;

    if (name === "" || email === "") {
        alert("Please fill in all required fields.");
        return false;
    }

    alert("Thank you for contacting us!");
    return true;
}

// Back to Top Button
function scrollToTop() {
    window.scrollTo({
        top: 0,
        behavior: "smooth"
    });
}

// Dark Mode
function toggleDarkMode() {
    document.body.classList.toggle("dark-mode");
}

// Display Current Year in Footer
document.addEventListener("DOMContentLoaded", function () {
    const year = document.getElementById("year");

    if (year) {
        year.textContent = new Date().getFullYear();
    }
});
