// this is the javascript for the contact form
// it checks the form before it gets sent

function checkForm(event) {
  // this stops the form from reloading the page
  event.preventDefault();
  var name = document.getElementById("name").value;
  var email = document.getElementById("email").value;
  var message = document.getElementById("message").value;

  var nameError = document.getElementById("name-error");
  var emailError = document.getElementById("email-error");
  var messageError = document.getElementById("message-error");

  // clear the old errors
  nameError.textContent = "";
  emailError.textContent = "";
  messageError.textContent = "";

  var hasError = false;

  if (name == "") {
    nameError.textContent = "Please type your name";
    hasError = true;
  }

  if (email == "") {
    emailError.textContent = "Please type your email";
    hasError = true;
  } else if (email.indexOf("@") == -1) {
    emailError.textContent = "That email does not look right";
    hasError = true;
  }

  if (message == "") {
    messageError.textContent = "Please type a message";
    hasError = true;
  }

  if (hasError) {
    return false;
  }

  // show the thank you message
  var success = document.getElementById("success-message");
  success.textContent = "thanks " + name + " i got your message";
  document.getElementById("contact-form").style.display = "none";

  return true;
}

document.getElementById("contact-form").addEventListener("submit", checkForm);
