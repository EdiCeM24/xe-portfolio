// const dropMenuEl = document.getElementById("dropMenu");
// const asideEl = document.getElementById("aside");
// const closeEl = document.getElementById("close");
const openModalServicesEl = document.getElementById("openModalServices");
const servicesContainerEl = document.getElementById("services-container");
const servicesCloseEl = document.getElementById("services-closeBtn");


// ABOUT MODAL
const aboutModalEl = document.getElementById("modalAbout");
const aboutContainerEl = document.getElementById("about-container");


// STRENGTHS
const openModalBtnEl = document.getElementById("openModalBtn"); // Target
const modalStrength = document.getElementById("modal-strength")
const strengthCloseBtnEl = document.querySelector("#strength-closeBtn");


// ABOUT SECTION CONTENT (TEXTs) DISPLAY
const contentDisplaysEl = document.querySelectorAll("#content-displays");
const contentRevealsEl = document.querySelectorAll("#content-reveals");


contentDisplaysEl.forEach((icon, index) => {
      
  icon.addEventListener("click", () => {
    contentDisplaysEl.forEach((icon) => {
      icon.classList.remove("rotate-60");
    });

    icon.classList.toggle("rotate-90");
    contentRevealsEl[index].classList.toggle("hidden");
  });
});




// SERVICES MODAL PAGE
function openServices() {
  servicesContainerEl.style.display = "block";

  setTimeout(() => {
    servicesContainerEl.classList.add('add-show');
  }, 10);
}

function closeServices() {
  servicesContainerEl.style.display = "none";
  
  setTimeout(() => {
    servicesContainerEl.classList.remove('add-show');
  }, 10);
}

window.addEventListener("click", (e) => {
  if(e.target === servicesContainerEl) {
    closeServices();
  }
});                                             


openModalServicesEl.addEventListener("click", openServices); // 2nd target
servicesCloseEl.addEventListener("click", closeServices);


// dropMenuEl.addEventListener('click', () => {
//   asideEl.style.display = "block";
// });

// closeEl.addEventListener('click', () => {
//   closeMenu();
// });

// function closeMenu() {
//   asideEl.style.display = "none";
// }







//ABOUT MODAL
aboutModalEl.addEventListener("click", (e) => {
  e.preventDefault();
  aboutContainerEl.classList.add("show"); 
});

function closeAbout() {
  //aboutContainerEl.style.display = "none"; // I need to change the DOM.

  aboutContainerEl.classList.remove("about-active");
  
  setTimeout(() => {
    aboutContainerEl.style.display = "none";
  }, 10);

}

//STRENGTH MODAL
function openModal() {
  // Make it visible immediately (display: flex) so transition can start
  modalStrength.style.display = 'block';
  // Use a slight delay to ensure browser reisters the 'display' change
  //before adding the 'active' class to trigger the transition
  setTimeout(() => {
    modalStrength.classList.add('active');
  }, 10);
}

function closeModal() {
  modalStrength.classList.remove('active');
  // wait for the transition to finish before hidding it (display: none;)
  setTimeout(() => {
    modalStrength.style.display = 'none';
  }, 300); // Must match th CSS transition duration (0.3s or 300ms)
}

// Event Listeners
openModalBtnEl.addEventListener('click', openModal);
strengthCloseBtnEl.addEventListener('click', closeModal);

// Close the modal if the user clicks outside the modal content (on the overlay)
window.addEventListener('click', (e) => {
  if(e.target === modalStrength) {
    closeModal();
  }
});


// CAROUSEL BOOTSTRAP
const myCarouselElement = document.querySelector('#myCarousel')

const carousel = new bootstrap.Carousel(myCarouselElement, {
  interval: 2000,
  touch: false
})

//Bootstap modal
const myModal = document.getElementById('myModal')
const myInput = document.getElementById('myInput')

myModal.addEventListener('shown.bs.modal', () => {
  myInput.focus()
})



// if(aboutContainerEl.classList.contains("show-about")) {
//     console.log("About modal still open");
//   } else {  
//     aboutContainerEl.classList.remove("show-about");
//   }
