// QUESTION BANK (central place)
const questionBank = [
  { question: "hello", answer: "Hey! How can I help you today? (price,services,contact)" },
  { question: "price", answer: "Prices depend on the service. Tell me more!" },
  { question: "services", answer: "We offer photography, videography, and editing." },
  { question: "contact", answer: "You can contact us via email or Instagram." },
];

// DOM elements
const chatBox = document.getElementById("chatBox");
const chatForm = document.getElementById("chatForm");
const userInput = document.getElementById("userInput");

// add message function
function addMessage(text, type) {
  const msg = document.createElement("div");
  msg.classList.add("message", type);
  msg.textContent = text;

  chatBox.appendChild(msg);

  // auto scroll to bottom
  chatBox.scrollTop = chatBox.scrollHeight;
}

// find answer
function getBotAnswer(input) {
  const lower = input.toLowerCase();

  const match = questionBank.find(item =>
    lower.includes(item.question)
  );

  return match
    ? match.answer
    : "For more info, please contact us directly via Email,Instagram or Whatsapp!";
}

// submit handler
chatForm.addEventListener("submit", function (e) {
  e.preventDefault();

  const userText = userInput.value.trim();
  if (!userText) return;

  // show user message
  addMessage(userText, "user");

  // get bot response
  const botReply = getBotAnswer(userText);

  setTimeout(() => {
    addMessage(botReply, "bot");
  }, 400);

  // clear input
  userInput.value = "";
});