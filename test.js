// task 1 sum of array elements

function findSum() {
  let numbers = [1, 2, 3, 4];

  let sum = 0;

  for (let i = 0; i < numbers.length; i++) {
    sum = sum + numbers[i];
  }

  document.getElementById("sumResult").innerHTML =
    "Sum of array elements is: " + sum;
}

// task 2 find average

function findAverage() {
  let numbers = [1, 2, 3, 4];

  let sum = 0;

  for (let i = 0; i < numbers.length; i++) {
    sum = sum + numbers[i];
  }

  let average = sum / numbers.length;

  document.getElementById("avgResult").innerHTML =
    "Average of array elements is: " + average;
}

// task 3 user login system

function loginSystem() {
  let username = document.getElementById("username").value;

  let password = document.getElementById("password").value;

  if (username === "admin" && password == 123) {
    document.getElementById("loginResult").innerHTML = "Login Successful!";
  } else {
    document.getElementById("loginResult").innerHTML =
      "Login failed. Invalid username or password.";
  }
}

// task 4 shopping calculator

function calculateDiscount() {
  let amount = document.getElementById("amount").value;

  let discount;

  if (amount >= 5000) {
    discount = amount * 0.2;
  } else {
    discount = amount * 0.1;
  }

  // Final bill
  let finalBill = amount - discount;

  // Display result
  document.getElementById("discountResult").innerHTML = `
    Original Amount: ${amount} <br>
    Discount: ${discount} <br>
    Final Bill: ${finalBill}
    `;
}
