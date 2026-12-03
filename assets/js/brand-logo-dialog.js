(function () {
  var openButton = document.querySelector("[data-brand-logos-open]");
  var dialog = document.getElementById("brand-logos-dialog");
  var closeButton = dialog.querySelector("[data-brand-logos-close]");

  openButton.addEventListener("click", function () {
    dialog.showModal();
    dialog.focus();
  });

  closeButton.addEventListener("click", function () {
    dialog.close();
  });

  dialog.addEventListener("close", function () {
    openButton.focus();
  });

  document.addEventListener("keydown", function (event) {
    if (event.key === "Escape" && dialog.open) {
      event.preventDefault();
      dialog.close();
    }
  });
}());
