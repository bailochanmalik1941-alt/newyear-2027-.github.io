
const username = document.getElementById("username");

const generateBtn = document.getElementById("generateBtn");

const result = document.getElementById("result");

const wishMessage = document.getElementById("wishMessage");

const copyBtn = document.getElementById("copyBtn");


generateBtn.addEventListener("click", function () {

    const name = username.value.trim();

    // Check empty input

    if (name === "") {
        alert("Please enter your name first!");
        username.focus();
        return;
    }

    // Personalized wishes

    const wishes = [

        `Dear ${name}, may your life always be filled with happiness, success, love and beautiful moments. Keep smiling and keep achieving great things! ❤️`,

        `Hello ${name}! You are capable of achieving amazing things. May every new day bring you fresh opportunities, confidence and endless happiness. ✨`,

        `Dear ${name}, never stop believing in yourself. Your hard work and positive attitude will take you towards success. Wishing you a wonderful day! 🌟`,

        `Hey ${name}! May your journey be full of exciting opportunities, unforgettable memories and wonderful achievements. Stay blessed! 💖`

    ];

    // Select a random wish

    const randomIndex = Math.floor(
        Math.random() * wishes.length
    );

    // Display wish

    wishMessage.textContent = wishes[randomIndex];

    result.classList.remove("hidden");

});


// Copy wish functionality

copyBtn.addEventListener("click", async function () {

    try {

        await navigator.clipboard.writeText(
            wishMessage.textContent
        );

        copyBtn.textContent = "✓ Copied Successfully!";

        setTimeout(function () {

            copyBtn.textContent = "📋 Copy Wish";

        }, 2000);

    } catch (error) {

        alert("Unable to copy. Please copy the message manually.");

    }

});


// Generate wish using Enter key

username.addEventListener("keydown", function (event) {

    if (event.key === "Enter") {

        generateBtn.click();

    }

});
