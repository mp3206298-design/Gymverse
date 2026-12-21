
const role = localStorage.getItem("gymRole");

const currentPage = window.location.pathname;

const dashboardPages = {
    Member: "member.html",
    Trainer: "trainer.html",
    Staff: "staff.html"
};

// Check whether user has selected a role
if (!role || !dashboardPages[role]) {
    window.location.href = "index.html";
}

// Prevent opening another role's dashboard
else if (!currentPage.endsWith(dashboardPages[role])) {
    window.location.href = dashboardPages[role];
}

// Logout function
function logout() {

    localStorage.removeItem("gymRole");

    window.location.href = "index.html";

}
