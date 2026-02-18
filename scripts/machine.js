// get value from an input field by ID
function getValueById(id) {
  const value = document.getElementById(id).value;
  return value;
}

// get balance by ID
function getBalance() {
  const balance = document.getElementById("current-balance").innerText;
  return Number(balance);
}

// set balance by element ID
function setBalance(value) {
  const BalanceElement = document.getElementById("current-balance");
  BalanceElement.innerText = value;
}
