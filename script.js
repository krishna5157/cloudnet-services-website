// CloudNet Services - Interactive Website

document.addEventListener("DOMContentLoaded", function () {

    // Contact button interaction
    const contactButton = document.getElementById("contactButton");

    if (contactButton) {
        contactButton.addEventListener("click", function () {
            alert(
                "Welcome to CloudNet Services! " +
                "Thank you for your interest in our cloud networking solutions."
            );
        });
    }

    // Highlight active navigation link
    const navLinks = document.querySelectorAll(".nav-links a");

    navLinks.forEach(function (link) {
        link.addEventListener("click", function () {
            navLinks.forEach(function (item) {
                item.classList.remove("active");
            });

            link.classList.add("active");
        });
    });

    // Console information
    console.log("CloudNet Services website loaded successfully.");
    console.log("HTML, CSS and JavaScript are connected.");

});
