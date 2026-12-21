
const role = localStorage.getItem("gymRole");

const roleTitle = document.getElementById("roleTitle");

const memberFields = document.getElementById("memberFields");
const trainerFields = document.getElementById("trainerFields");
const staffFields = document.getElementById("staffFields");

// Redirect if no role is selected
if (!role) {
    window.location.href = "index.html";
}

// Hide all role-specific fields
memberFields.style.display = "none";
trainerFields.style.display = "none";
staffFields.style.display = "none";

// Display fields according to selected role
if (role === "Member") {

    roleTitle.innerText = "MEMBER REGISTRATION";
    memberFields.style.display = "block";

} 
else if (role === "Trainer") {

    roleTitle.innerText = "TRAINER REGISTRATION";
    trainerFields.style.display = "block";

} 
else if (role === "Staff") {

    roleTitle.innerText = "STAFF REGISTRATION";
    staffFields.style.display = "block";

} 
else {
    window.location.href = "index.html";
}

// Set required fields for selected role
document.getElementById("fitnessGoals").required =
    role === "Member";

document.getElementById("specialization").required =
    role === "Trainer";

document.getElementById("experience").required =
    role === "Trainer";

document.getElementById("staffPosition").required =
    role === "Staff";

// Registration form submission
document.getElementById("registerForm")
.addEventListener("submit", function(event) {

    event.preventDefault();

    const password =
        document.getElementById("password").value;

    const confirmPassword =
        document.getElementById("confirmPassword").value;

    if (password !== confirmPassword) {

        alert("Passwords do not match!");
        return;

    }

    if (role === "Member") {

        alert("Member registration form submitted!");

    } 
    else if (role === "Trainer") {

        alert("Trainer registration submitted. Admin approval required.");

    } 
    else if (role === "Staff") {

        alert("Staff registration submitted. Admin approval required.");

    }

});
