document.addEventListener("DOMContentLoaded", () => {
    const userInput = document.getElementById("user-input");
    const sendButton = document.getElementById("send-button");
    const messages = document.getElementById("messages");

    sendButton.addEventListener("click", () => {
        const userText = userInput.value;
        if (userText.trim() !== "") {
            addMessage(userText, "user");
            userInput.value = "";
            getBotResponse(userText);
        }
    });

    userInput.addEventListener("keypress", (e) => {
        if (e.key === "Enter") {
            sendButton.click();
        }
    });

    function addMessage(text, sender) {
        const messageElement = document.createElement("div");
        messageElement.className = `message ${sender}-message`;
        messageElement.textContent = text;
        messages.appendChild(messageElement);
        messages.scrollTop = messages.scrollHeight;
    }

    async function getBotResponse(userText) {
        try {
            const response = await fetch("http://localhost:3000/api/chat", {
                method: "POST",
                headers: {
                    "Content-Type": "application/json"
                },
                body: JSON.stringify({ message: userText })
            });

            const data = await response.json();
            addMessage(data.reply, "bot");
        } catch (error) {
            console.error("Error:", error);
            addMessage("Sorry, I couldn't reach the server.", "bot");
        }
    }
});
