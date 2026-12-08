
const promptInput = document.getElementById("prompt");
const ratioInput = document.getElementById("ratio");
const generateButton = document.getElementById("generate");
const statusText = document.getElementById("status");

generateButton.addEventListener("click", () => {
  const prompt = promptInput.value.trim();
  const ratio = ratioInput.value;

  if (!prompt) {
    statusText.textContent = "PLEASE DESCRIBE YOUR IMAGE FIRST.";
    promptInput.focus();
    return;
  }

  statusText.textContent =
    "PROMPT RECEIVED · " + ratio + " · ENGINE NOT CONNECTED";

  console.log("RAF AI Prompt:", prompt);
  console.log("Image Ratio:", ratio);
});
