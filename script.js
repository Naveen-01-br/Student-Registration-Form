$(document).ready(function () {

    // Set maximum date of birth to today
    let today = new Date().toISOString().split("T")[0];
    $("#dob").attr("max", today);

    // Allow only digits in phone number
    $("#phone").on("input", function () {
        this.value = this.value.replace(/\D/g, "").slice(0, 10);
    });

    // Form submission
    $("#registrationForm").on("submit", function (event) {

        event.preventDefault();

        let name = $("#name").val().trim();
        let email = $("#email").val().trim();
        let phone = $("#phone").val().trim();

        // Name validation
        if (name.length < 3) {
            alert("Please enter a valid full name.");
            $("#name").focus();
            return;
        }

        // Email validation
        let emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

        if (!emailPattern.test(email)) {
            alert("Please enter a valid email address.");
            $("#email").focus();
            return;
        }

        // Phone validation
        let phonePattern = /^[0-9]{10}$/;

        if (!phonePattern.test(phone)) {
            alert("Please enter a valid 10-digit phone number.");
            $("#phone").focus();
            return;
        }

        // Show success message
        $("#registrationForm").fadeOut(400, function () {
            $("#successMessage").fadeIn(600);
        });

    });

    // Reset form
    $("#registrationForm").on("reset", function () {
        setTimeout(function () {
            $("#registrationForm").show();
            $("#successMessage").hide();
        }, 0);
    });

    // New registration button
    $("#newRegistration").click(function () {

        $("#registrationForm")[0].reset();

        $("#successMessage").fadeOut(300, function () {
            $("#registrationForm").fadeIn(500);
        });

    });

    // Input focus animation
    $(".form-group input, .form-group select, .form-group textarea")
        .on("focus", function () {
            $(this).parent().addClass("focused");
        })
        .on("blur", function () {
            $(this).parent().removeClass("focused");
        });

});