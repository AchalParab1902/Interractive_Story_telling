function myMenuFunction() {
    var i = document.getElementById("navMenu");

    if (i.className === "nav-menu") {
        i.className += " responsive";
    } else {
        i.className = "nav-menu";
    }
}

var a = document.getElementById("loginBtn");
var b = document.getElementById("registerBtn");
var x = document.getElementById("login");
var y = document.getElementById("register");

function login() {
    x.style.left = "4px";
    y.style.right = "-520px";
    a.className += " white-btn";
    b.className = "btn";
    x.style.opacity = 1;
    y.style.opacity = 0;
}

function register() {
    x.style.left = "-510px";
    y.style.right = "5px";
    a.className = "btn";
    b.className += " white-btn";
    x.style.opacity = 0;
    y.style.opacity = 1;
}

/*  Save user data when Sign Up is clicked */


/*  Check saved data when logging in */
function goToHome() {
    let username = document.querySelector("#login input[placeholder='Username or Email']").value;
    let password = document.querySelector("#login input[placeholder='Password']").value;

    let storedUser = JSON.parse(localStorage.getItem("user"));
    const loginMsg = document.getElementById("loginMsg");

    if (storedUser && (storedUser.email === username || storedUser.firstname === username) && storedUser.password === password) {
        // Login success
        loginMsg.innerText = "✅ Login successful!";
        loginMsg.classList.add("show");

        setTimeout(() => {
            loginMsg.classList.remove("show");
            window.location.href = "home.html"; 
        }, 3000);
    } else {
        // Login failed
        loginMsg.innerText = "⚠️ Invalid username or password!";
        loginMsg.classList.add("show");

        setTimeout(() => {
            loginMsg.classList.remove("show");
        }, 3000);
    }
}


function saveUser() {
    const firstname = document.getElementById("regFirstname").value.trim();
    const lastname = document.getElementById("regLastname").value.trim();
    const email = document.getElementById("regEmail").value.trim();
    const password = document.getElementById("regPassword").value.trim();
    const msgBox = document.getElementById("registerMsg");

    if(firstname && lastname && email && password){
        let user = { firstname, lastname, email, password };
        localStorage.setItem("user", JSON.stringify(user));

        msgBox.innerText = "✅ Registration successful! You can now log in.";
        msgBox.classList.add("show");

       
        setTimeout(() => {
            msgBox.classList.remove("show");
            login();
        }, 3000);

        // reset fields
        document.getElementById("regFirstname").value = "";
        document.getElementById("regLastname").value = "";
        document.getElementById("regEmail").value = "";
        document.getElementById("regPassword").value = "";

    } else {
        msgBox.innerText = "⚠️ Please fill all fields.";
        msgBox.classList.add("show");

        setTimeout(() => msgBox.classList.remove("show"), 3000);
    }
}


function showRegisterMessage(message) {
    const msgBox = document.getElementById("registerMsg");
    msgBox.innerText = message;
    msgBox.classList.add("show");

    setTimeout(() => {
        msgBox.classList.remove("show");
    }, 3000);
}

