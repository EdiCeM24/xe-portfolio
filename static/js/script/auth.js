// Signup and Login Modal
const signupBtnPopup = document.getElementById("signupBtn"); // Right -3
const loginBtnPopup = document.getElementById("loginBtn-inner"); // Right-3

const closeLoginPopup = document.querySelector(".login-contents");
const closeLoginInner = document.querySelector('.loginBtn-inner');

const signupPopupEl = document.querySelector("#signup-popup"); //Right-1 - the main signup form
const loginPopupEl = document.getElementById("login-popup");
// const loginFormClose = document.getElementById("");

// Home Page Message Cleaner DOM
const messageClear = document.getElementById('message-clear');
const messageContainerEl = document.getElementById('message-container');


const dropBtnEl = document.querySelector(".dropBtn"); // Right-2
const signupLoginEl = document.querySelector("#signupLogin"); // Right-2
const authCloseEl = document.getElementById("auth-close"); // Right-2



messageClear.addEventListener('click', () => {
  
});

function clearMessage() {
  if (messageContainerEl) {
    messageContainerEl.classList.remove('delete');
  }

  setTimeout(() => {
    messageContainerEl.style.display = 'none';
  }, 10);
}

// Event Listeners
signupBtnPopup.addEventListener('click', signupBtnPopupForm);
loginBtnPopup.addEventListener('click', loginBtnPopupForm);
closeLoginInner.addEventListener('click', closeSignupLoginPopup)

function loginBtnPopupForm() {
  loginPopupEl.classList.add("open-login-popup");
}

function loginFormClose() {
  loginPopupEl.classList.remove("open-login-popup");
}

function closeSignupLoginPopup() {
  closeLoginPopup.style.display = 'none';
}


// function closeLogin() {
//   if(loginBtnPopup === "click") {
//      loginPopupEl.classList.remove("signupLoginDisplay");
//   }

//   loginPopupEl.style.display = "none";
// }

window.addEventListener("click", (e) => {
  if(e.target === loginPopupEl) {
    loginFormClose();
  }
});

// this id done
function signupBtnPopupForm() {
  signupPopupEl.classList.add("open-popup");
  console.log('is clicked and it will open')
  if (signupPopupEl) {
    signupPopupEl.style.display = 'block';
  }
}

function formClose() {
  signupPopupEl.classList.remove("open-popup");
  if (signupBtnPopup === 'click') {
    signupPopupEl.style.display = 'none';
  }
}

window.addEventListener("click", (e) => {
  if(e.target === signupPopupEl) {
    formClose();
  }
});

function closeSignupDisplay() {
  if(signupBtnPopup === "click") {
     signupLoginEl.classList.remove("signupLoginDisplay");
  }

  signupLoginEl.style.display = "none";
}



// Login Btn on Navbar (This control the signup and login on Navbar)
function openDropBtn() {
  signupLoginEl.style.display = "block"; // this the error
  console.log('hurray! I was clicked.');

  setTimeout(() => {
    signupLoginEl.classList.add('show');
  }, 10);
}

function authClose() {
  signupLoginEl.classList.remove("show");

  setTimeout(() => {
    signupLoginEl.style.display = "none";
  }, 10);
}

window.addEventListener("click", (e) => {
  if(e.target === signupLoginEl) {
    authClose();
  }
});

//Button on click
dropBtnEl.addEventListener("click", openDropBtn);
authCloseEl.addEventListener("click", authClose);

