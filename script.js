// Simple popup simulation for chatbot button
function openChat() {
  alert("Chatbot coming soon! Stay tuned for updates.");
}

// Newsletter form validation
document.querySelectorAll("form").forEach(form => {
  form.addEventListener("submit", e => {
    e.preventDefault();
    alert("Thank you for subscribing!");
    form.reset();
});
});