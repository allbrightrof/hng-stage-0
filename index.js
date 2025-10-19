
document.addEventListener("DOMContentLoaded", () => {
  const timeElement = document.querySelector('[data-testid="test-user-time"]');
  if (timeElement) {
    timeElement.textContent = Date.now().toString();
  }
});


function setName(name) {
  const n = document.querySelector('[data-testid="test-user-name"]');
  if (n) n.textContent = name;
}
