const myForm = document.querySelector("form");
const successState = document.querySelector(".success");

myForm.addEventListener("submit", (event) => {
  event.preventDefault();
  let isValid = true;

  // FIRST NAME
  const firstName = document.getElementById("first-name");
  const firstNameError = firstName.parentElement.querySelector(".error-state");

  if (firstName.value.trim() === "") {
    firstNameError.textContent = "This Field is required";
    firstName.style.borderColor = "red";
    isValid = false;
  } else {
    firstNameError.textContent = "";
    firstName.style.borderColor = "black";
  }

  // LAST NAME
  const lastName = document.getElementById("last-name");
  const lastNameError = lastName.parentElement.querySelector(".error-state");

  if (lastName.value.trim() === "") {
    lastName.style.borderColor = "red";
    lastNameError.textContent = "This Field is required";
    isValid = false;
  } else {
    lastNameError.textContent = "";
    lastName.style.borderColor = "black";
  }

  // EMAIL ID
  const emailId = document.getElementById("email-address");
  const emailIdError = emailId.parentElement.querySelector(".error-state");

  if (/^[a-z]+@[a-z]+\.[a-z]+$/gi.test(emailId.value)) {
    emailIdError.textContent = "";
    emailId.style.borderColor = "black";
  } else {
    emailId.style.borderColor = "red";
    emailIdError.textContent = "Please enter a valid email address";
    isValid = false;
  }

  // MESSAGE
  const message = document.getElementById("message");
  const messageError = message.parentElement.querySelector(".error-state");

  if (message.value.trim() === "") {
    messageError.textContent = "This Field is required";
    message.style.borderColor = "red";
    isValid = false;
  } else {
    messageError.textContent = "";
    message.style.borderColor = "black";
  }

  // RADIO BUTTONS
  const radioButtons = document.querySelectorAll('input[name="query-type"]');
  const radioError = document.querySelector(".query .error-state");

  let querySelected = false;
  radioButtons.forEach((radio) => {
    if (radio.checked) {
      querySelected = true;
    }
  });

  if (querySelected === false) {
    radioError.textContent = "Please select a query type";
    isValid = false;
  } else {
    radioError.textContent = "";
  }

  // CHECKBOX
  const declaration = document.getElementById("declaration");
  const declarationError = document.querySelector(".last-error");

  if (declaration.checked) {
    declarationError.textContent = "";
  } else {
    declarationError.textContent =
      "To submit this form please consent to being contacted";

    isValid = false;
  }

  // Valid Or Not
  if (isValid) {
    successState.style.display = "block";
  }
});
