$(document).ready(function() {
  // Function to validate email format
  function isValidEmail(email) {
    const emailRegex = /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/;
    return emailRegex.test(email);
  }

  // Handle form submission
  $("#contactForm").on('submit', function(e) {
    e.preventDefault();
    
    let isValid = true;
    const form = $(this);

    // Reset previous validation states
    form.find('.is-invalid').removeClass('is-invalid');

    // Validate Name
    const name = $("#name").val().trim();
    if (!name) {
      $("#name").addClass('is-invalid');
      isValid = false;
    }

    // Validate Email
    const email = $("#email").val().trim();
    if (!email || !isValidEmail(email)) {
      $("#email").addClass('is-invalid');
      isValid = false;
    }

    // Validate Subject
    const subject = $("#subject").val().trim();
    if (!subject) {
      $("#subject").addClass('is-invalid');
      isValid = false;
    }

    // Validate Message
    const message = $("#message").val().trim();
    if (!message) {
      $("#message").addClass('is-invalid');
      isValid = false;
    }

    // If form is valid, you can submit it
    if (isValid) {
      // Here you can add AJAX call to submit the form
      alert('Form validated successfully!');
      form[0].reset(); // Reset form after successful validation
    }
  });

  // Remove invalid class on input when user starts typing
  $("#contactForm input, #contactForm textarea").on('input', function() {
    $(this).removeClass('is-invalid');
  });
});