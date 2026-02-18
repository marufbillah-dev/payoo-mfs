document.getElementById("cash-out-btn").addEventListener("click", function () {
  // 1: get the agent number and validate
  const agentNumber = document.getElementById("agent-number").value;

  if (agentNumber.length !== 11) {
    alert("Invalid Agent Number");
    return;
  }

  // 2: get the amount, validate and convert to number
  const cashOutAmount = Number(
    document.getElementById("cash-out-amount").value,
  );

  if (cashOutAmount <= 0) {
    alert("Invalid Amount");
    return;
  }

  // 3: get the current balance, validate and convert to number
  const currentBalanceElement = document.getElementById("current-balance");
  const currentBalance = Number(currentBalanceElement.innerText);

  // 4: calculate new balance
  const newBalance = currentBalance - cashOutAmount;

  if (cashOutAmount > currentBalance) {
    alert("Insufficient Balance");
    return;
  }

  // 5: get the PIN and verify
  const cashOutPin = document.getElementById("cash-out-pin").value;

  if (cashOutPin == "1234") {
    // 5.1: if true :: show an alert and update balance
    alert("Cash Out Successful!");
    currentBalanceElement.innerText = newBalance;
  } else {
    // 5.3; if false :: show an alert and return
    alert("Invalid PIN");
    return;
  }
});
