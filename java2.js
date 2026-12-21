
const role = localStorage.getItem("gymRole");

if (!role) {
    window.location.href = "login1.html";
} else {
    document.getElementById("roleTitle").innerText =
        role.toUpperCase() + " LOGIN";
}

function loginUser(event) {

    event.preventDefault();

    const email = document.getElementById("email").value;
    const password = document.getElementById("password").value;

    alert("Login form submitted for " + role);

}
