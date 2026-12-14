const welcomeButton = document.querySelector("#welcome-button");
const welcomeMessage = document.querySelector("#welcome-message");

if (welcomeButton && welcomeMessage) {
  if (window.jQuery) {
    jQuery(function ($) {
      $(welcomeButton).on("click", function () {
        $(welcomeMessage).stop(true, true).slideDown(180);
        $(this).text("Welcome message shown");
      });
    });
  } else {
    welcomeButton.addEventListener("click", function () {
      welcomeMessage.hidden = false;
      welcomeButton.textContent = "Welcome message shown";
    });
  }
}
