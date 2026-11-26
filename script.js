// Password show

/* Page navigation */
function login() {
    window.location.href = "login.html";
}

function reg() {
    window.location.href = "register.html";
}

document.addEventListener("DOMContentLoaded", function () {

    // REGISTER PAGE

    const regForm = document.getElementById("regForm");
    if (regForm) {
        regForm.addEventListener("submit", function (event) {
            event.preventDefault();

            // show2();

            let name = document.getElementById("name2").value.trim();
            let age = document.getElementById("age").value.trim();
            let email = document.getElementById("email").value.trim();
            // let pass = document.getElementById("pass").value.trim();
            let call = document.getElementById("call").value.trim();
            let dob = document.getElementById("dob").value.trim();
            let role = document.getElementById("role").value.trim().toLowerCase();

            // Gender check
            let gender = "";
            if (document.getElementById("male") && document.getElementById("male").checked) {
                gender = "male";
            } else if (document.getElementById("female") && document.getElementById("female").checked) {
                gender = "female";
            }

            let userlist = JSON.parse(localStorage.getItem("userdata")) || [];

            // Duplicate email check
            let normEmail = email.toLowerCase();
            let dup = userlist.some(function (user) {
                return user.email.toLowerCase() === normEmail;
            });

            if (dup) {
                alert("Already Created !!!!");
                return;
            }

            userlist.push({
                name: name,
                age: age,
                gender: gender,
                email: email,
                phone: call,
                dob: dob,
                role: role
            });

            localStorage.setItem("userdata", JSON.stringify(userlist));

            alert("success !!!!");
            regForm.reset();
            window.location.href = "login.html";
        });
    }

    //  LOGIN PAGE 

    const loginform = document.getElementById("loginForm");
    if (loginform) {
        loginform.addEventListener("submit", function (event) {
            event.preventDefault();

            const loginName = document.getElementById("loginName").value.trim().toLowerCase();
            const loginEmail = document.getElementById("loginEmail").value.trim().toLowerCase();

            const usersList = JSON.parse(localStorage.getItem("userdata")) || [];

            
            const matchedUser = usersList.find(function (user) {
                return (
                    user.name.trim().toLowerCase() === loginName &&
                    user.email.trim().toLowerCase() === loginEmail
                );
            });

            if (!matchedUser) {
                alert("This data not found");
                return;
            }

         
            localStorage.setItem("loggedInUser", JSON.stringify(matchedUser));

            const role = (matchedUser.role || "").trim().toLowerCase();

            if (role === "student") {
                window.location.href = "student.html";
            } else if (role === "staff") {
                window.location.href = "staff.html";
            } else if (role === "admin") {
                window.location.href = "admin.html";
            } else {
                alert("Invalid role found for this user!");
            }
        });
    }


// dass
    renderStudentPage();
    renderStaffPage();
    renderAdminPage();
});


function createrow(users) {
    if (!users.length) {
        return `<tr><td colspan="7" style="text-align:center;">No records found</td></tr>`;
    }

    return users.map(function (u) {
        return `
            <tr>
                <td>${u.name || "-"}</td>
                <td>${u.email || "-"}</td>
                <td>${u.role || "-"}</td>
                <td>${u.age || "-"}</td>
                <td>${u.gender || "-"}</td>
                <td>${u.phone || "-"}</td>
                <td>${u.dob || "-"}</td>
            </tr>
        `;
    }).join("");
}

// Student Page
function renderStudentPage() {
    const welcomeEl = document.getElementById("welcomeStudent");
    if (!welcomeEl) return;

    const currentUser = JSON.parse(localStorage.getItem("loggedInUser"));
    if (!currentUser || (currentUser.role || "").toLowerCase() !== "student") {
        window.location.href = "login.html";
        return;
    }

welcomeEl.innerHTML = `Welcome to this Tech Company Dear <span class="username">${currentUser.name}</span>`;

}

// Staff Page
function renderStaffPage() {
    const studentTableBody = document.getElementById("staffStudentTableBody");
    if (!studentTableBody) return;

    const currentUser = JSON.parse(localStorage.getItem("loggedInUser"));
    if (!currentUser || (currentUser.role || "").toLowerCase() !== "staff") {
        window.location.href = "login.html";
        return;
    }

    const allUsers = JSON.parse(localStorage.getItem("userdata")) || [];
    const studentsOnly = allUsers.filter(function (u) {
        return (u.role || "").toLowerCase() === "student";
    });

    studentTableBody.innerHTML = createrow(studentsOnly);
}

function renderAdminPage() {
    const staffTableBody = document.getElementById("adminStaffTableBody");
    const studentsTableBody = document.getElementById("adminStudentsTableBody");
    if (!staffTableBody || !studentsTableBody) return;

    const currentUser = JSON.parse(localStorage.getItem("loggedInUser"));
    if (!currentUser || (currentUser.role || "").toLowerCase() !== "admin") {
        window.location.href = "login.html";
        return;
    }

    const allUsers = JSON.parse(localStorage.getItem("userdata")) || [];

    // Split into two separate lists
    const staffOnly = allUsers.filter(u => (u.role || "").toLowerCase() === "staff");
    const studentsOnly = allUsers.filter(u => (u.role || "").toLowerCase() === "student");

    // Render each table separately
    staffTableBody.innerHTML = createrow(staffOnly);
    studentsTableBody.innerHTML = createrow(studentsOnly);
}