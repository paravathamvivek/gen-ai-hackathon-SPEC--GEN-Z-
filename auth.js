// ---------- SIGNUP ----------
document.addEventListener("DOMContentLoaded", () => {

const signupForm = document.getElementById("signupForm");
if (signupForm) {
    signupForm.addEventListener("submit", function(e){
        e.preventDefault();

        const name = document.getElementById("name").value.trim();
        const email = document.getElementById("email").value.trim();
        const password = document.getElementById("password").value.trim();
        const msg = document.getElementById("signupMsg");

        if(!name || !email || !password){
            msg.textContent = "Fill all fields";
            return;
        }

        if(localStorage.getItem(email)){
            msg.textContent = "User already exists!";
            return;
        }

        const user = {name, email, password};
        localStorage.setItem(email, JSON.stringify(user));

        msg.style.color = "lightgreen";
        msg.textContent = "Signup successful! Go to login.";

        setTimeout(()=>{
            window.location.href = "login.html";
        },1200);
    });
}


// ---------- LOGIN ----------
const loginForm = document.getElementById("loginForm");
if (loginForm) {
    loginForm.addEventListener("submit", function(e){
        e.preventDefault();

        const email = document.getElementById("loginEmail").value.trim();
        const password = document.getElementById("loginPassword").value.trim();
        const msg = document.getElementById("loginMsg");

        const storedUser = localStorage.getItem(email);

        if(!storedUser){
            msg.textContent = "User not found. Sign up first.";
            return;
        }

        const user = JSON.parse(storedUser);

        if(user.password !== password){
            msg.textContent = "Wrong password!";
            return;
        }

        msg.style.color = "lightgreen";
        msg.textContent = "Login successful!";

        localStorage.setItem("loggedInUser", email);

        setTimeout(()=>{
            window.location.href = "index.html";
        },1000);
    });
}

});
