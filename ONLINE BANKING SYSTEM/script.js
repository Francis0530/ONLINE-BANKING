const users = [
    { username: "jaylord", password: "jaylord123", role: "Admin" },
    { username: "user1", password: "user123", role: "Customer" },
    { username: "user2", password: "pass234", role: "Customer" },
    { username: "user3", password: "mypassword", role: "Customer" },
    { username: "manager", password: "manager123", role: "Admin" }
];

function login() {
    const usernameInput = document.getElementById("username").value.trim();
    const passwordInput = document.getElementById("password").value.trim();
    const roleInput = document.getElementById("role").value;

    const user = users.find(
        (u) =>
            u.username === usernameInput &&
            u.password === passwordInput &&
            u.role === roleInput
    );

    if (user) {
        document.getElementById("login-form").classList.add("hidden");
        document.getElementById("dashboard").classList.remove("hidden");

        document.getElementById("user").innerText = user.username;
        document.getElementById("user-role").innerText = user.role;

        if (user.role === "Admin") {
            document.getElementById("admin-tools").classList.remove("hidden");
            document.getElementById("customer-tools").classList.add("hidden");
        } else {
            document.getElementById("customer-tools").classList.remove("hidden");
            document.getElementById("admin-tools").classList.add("hidden");
        }

        document.getElementById("error").innerText = "";
    } else {
        document.getElementById("error").innerText = "Invalid credentials!";
    }
}

function logout() {
    document.getElementById("login-form").classList.remove("hidden");
    document.getElementById("dashboard").classList.add("hidden");

    document.getElementById("username").value = "";
    document.getElementById("password").value = "";
    document.getElementById("role").value = "Customer";
}
