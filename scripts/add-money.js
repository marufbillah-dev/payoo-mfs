document.getElementById("add-money-btn").addEventListener("click", function () {
  // 1: get the bank name
  const bankName = getValueById("select-bank");

  if (bankName == "Select Bank") {
    alert("Please select a bank to continue...");
    return;
  }

  //   2: get the bank account
  const bankAccount = getValueById("bank-account-number");

  if (bankAccount.length !== 11) {
    alert("Invalid Account Number");
    return;
  }

  //  3: get the add money amount
  const addMoneyAmount = getValueById("add-money-amount");

  if (addMoneyAmount <= 0) {
    alert("Invalid Amount");
    return;
  }

  //   4: get the current balance
  const balance = getBalance();

  //   5: get the PIN and calculate new balance
  const pin = getValueById("add-money-pin");
  const newBalance = balance + Number(addMoneyAmount);

  if (pin == "1234") {
    // 5.1: if true :: show an alert and update balance
    alert("Add Money Successful!");
    setBalance(newBalance);
  } else {
    // 5.2; if false :: show an alert and return
    alert("Invalid PIN");
    return;
  }
});
