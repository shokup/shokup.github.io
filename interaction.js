const buttons = document.querySelectorAll(".button");

buttons.forEach(function(button) {

    function enlargeButton() {
        button.style.transform = "scale(1.1)";
    }

    function shrinkButton() {
        button.style.transform = "scale(1)";
    }

    button.addEventListener("mouseenter", enlargeButton);
    button.addEventListener("mouseleave", shrinkButton);

});