const messages = document.querySelectorAll(".message");
const markAllButton = document.getElementById("mark-all-button");
const emptyMessage = document.getElementById("empty-message");
const messageList = document.getElementById("message-list");

messages.forEach(function(message) {
    message.addEventListener("click", function() {
        message.classList.remove("unread");

        const dot = message.querySelector(".unread-dot");

        if (dot) {
            dot.remove();
        }
    });
});

markAllButton.addEventListener("click", function() {
    messages.forEach(function(message) {
        message.classList.remove("unread");

        const dot = message.querySelector(".unread-dot");

        if (dot) {
            dot.remove();
        }
    });
});

function checkMessages() {
    if (messageList.children.length === 0) {
        emptyMessage.style.display = "block";
    } else {
        emptyMessage.style.display = "none";
    }
}
checkMessages();
