document.getElementById("cash-out-btn").addEventListener("click", function () {
  // 1: get the agent number and validate
  const agentNumber = getValueById("agent-number");

  if (agentNumber.length !== 11) {
    alert("Invalid Agent Number");
    return;
  }

  // 2: get the amount, validate and convert to number
  const cashOutAmount = Number(getValueById("cash-out-amount"));

  if (cashOutAmount <= 0) {
    alert("Invalid Amount");
    return;
  }

  // 3: get the current balance, validate and convert to number
  const balance = getBalance();

  // 4: calculate new balance
  const newBalance = balance - cashOutAmount;

  if (cashOutAmount > balance) {
    alert("Insufficient Balance");
    return;
  }

  // 5: get the PIN and verify
  const pin = getValueById("cash-out-pin");

  if (pin == "1234") {
    // 5.1: if true :: show an alert and update balance
    alert("Cash Out Successful!");
    setBalance(newBalance);
  } else {
    // 5.2; if false :: show an alert and return
    alert("Invalid PIN");
    return;
  }
});
