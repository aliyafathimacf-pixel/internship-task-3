
function validateForm() {

    // Get form values
    let name = document.forms["contactForm"]["name"].value.trim();
    let email = document.forms["contactForm"]["email"].value.trim();
    let message = document.forms["contactForm"]["message"].value.trim();

    // 1. Validate empty fields
    if (name === "" || email === "" || message === "") {
        alert("All fields must be filled out!");
        return false;
    }

    // 2. Validate email format
    let emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (!emailPattern.test(email)) {
        alert("Please enter a valid email address!");
        return false;
    }

    // 3. Retrieve existing submissions safely
    let submissions = [];

    try {
        submissions = JSON.parse(
            localStorage.getItem("contacts")
        ) || [];

        // Ensure stored data is an array
        if (!Array.isArray(submissions)) {
            submissions = [];
        }

    } catch (error) {
        submissions = [];
    }

    // 4. Create a new contact object
    let contact = {
        name: name,
        email: email,
        message: message
    };

    // 5. Add new contact to submissions array
    submissions.push(contact);

    // 6. Save submissions in LocalStorage
    try {
        localStorage.setItem(
            "contacts",
            JSON.stringify(submissions)
        );

    } catch (error) {
        alert("Unable to save your submission. Please try again.");
        return false;
    }

    // 7. Display success message
    alert("Your form has been submitted successfully!");

    // 8. Clear the form
    document.forms["contactForm"].reset();

    // Prevent page refresh
    return false;
}
