document.getElementById("login-btn").addEventListener("click", function () {
  // get the mobile number
  const mobileNumber = document.getElementById("mobile-number").value;
  console.log(mobileNumber);

  // get the PIN
  const pin = document.getElementById("pin").value;
  console.log(pin);

  //   mobile number and pin verify
  if (mobileNumber == "01234567890" && pin == "1234") {
    alert("login success!");
    window.location.assign("../home.html");
  } else {
    alert("invalid credentials!");
    return;
  }
});
