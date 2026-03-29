const BASE_URL = "http://localhost:8080/api";

// REGISTER
async function register() {
    const username = document.getElementById("regUser").value;
    const password = document.getElementById("regPass").value;

    const res = await fetch(`${BASE_URL}/auth/register`, {
        method: "POST",
        headers: {
            "Content-Type": "application/json"
        },
        body: JSON.stringify({ username, password })
    });

    const data = await res.text();
    alert(data);
}

// LOGIN
async function login() {
    const username = document.getElementById("logUser").value;
    const password = document.getElementById("logPass").value;

    const res = await fetch(`${BASE_URL}/auth/login`, {
        method: "POST",
        headers: {
            "Content-Type": "application/json"
        },
        body: JSON.stringify({ username, password })
    });

    const token = await res.text();

    // store token
    localStorage.setItem("token", token);

    alert("Login success!");
}

// CALL PROTECTED API
async function getData() {
    const token = localStorage.getItem("token");

    const res = await fetch("http://localhost:8080/api/hello", {
        method: "GET",
        headers: {
            "Authorization": "Bearer " + token
        }
    });

    const data = await res.text();
    alert(data);
}