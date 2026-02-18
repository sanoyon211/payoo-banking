document.getElementById('login-btn').addEventListener('click', function () {
  // 1 get the mobile number
  const numberInput = document.getElementById('input-number');
  const contactNumber = numberInput.value;
  console.log(contactNumber);

  // 2 get the pin number
  const pin = document.getElementById('input-pin');
  const pinValue = pin.value;
  console.log(pinValue);

  // 3  match pin and mobile number
  if (contactNumber == '01715825331' && pinValue == '1234') {
    // 3.1 true ::: >> alert > homepage
    alert('login successful');
    window.location.assign('/home.html')

  } else {
    alert('login failed')
    return;
  }
  
  // 3.1 false ::: >> alert > return
});
