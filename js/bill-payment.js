const paymentForm = document.getElementById("payment-form");
const paymentMessage = document.getElementById("payment-message");

paymentForm.addEventListener("submit", function(event) {
    event.preventDefault();

    const category = document.getElementById("category").value;
    const recipient = document.getElementById("recipient").value.trim();
    const accountNumber = document.getElementById("account-number").value.trim();
    const amount = Number(document.getElementById("amount").value);

    if (!category || !recipient || !accountNumber || amount <= 0) {
        paymentMessage.textContent = "Please fill in all fields correctly.";
        paymentMessage.className = "error";
        return;
    }

    paymentMessage.textContent =
        "Payment of $" + amount.toFixed(2) + " for " + category +
        " was completed successfully!";

    paymentMessage.className = "success";

    paymentForm.reset();
});
