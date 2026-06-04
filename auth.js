// SIGNUP

const signupForm =
document.getElementById("signupForm");

if(signupForm){

signupForm.addEventListener("submit",function(e){

e.preventDefault();

const name =
document.getElementById("name").value;

const email =
document.getElementById("email").value;

const password =
document.getElementById("password").value;

const user = {
name,
email,
password
};

localStorage.setItem(
"user",
JSON.stringify(user)
);

alert("Account Created Successfully");

window.location.href="login.html";

});

}

// LOGIN

const loginForm =
document.getElementById("loginForm");

if(loginForm){

loginForm.addEventListener("submit",function(e){

e.preventDefault();

const email =
document.getElementById("loginEmail").value;

const password =
document.getElementById("loginPassword").value;

const storedUser =
JSON.parse(localStorage.getItem("user"));

if(
storedUser &&
storedUser.email === email &&
storedUser.password === password
){

localStorage.setItem(
"currentUser",
storedUser.name
);

alert("Login Successful");

window.location.href="index.html";

}
else{

alert("Invalid Email or Password");

}

});

}

// LOGOUT FUNCTION

function logout(){

localStorage.removeItem("currentUser");

window.location.href="login.html";

}