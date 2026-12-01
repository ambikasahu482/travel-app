const menuBtn = document.getElementById("menu-btn");
const navLinks = document.getElementById("nav-links");
const menuBtnIcon = menuBtn.querySelector("i");

menuBtn.addEventListener("click", (e) => {
  navLinks.classList.toggle("open");

  const isOpen = navLinks.classList.contains("open");
  menuBtnIcon.setAttribute("class", isOpen ? "ri-close-line" : "ri-menu-line");
});

navLinks.addEventListener("click", (e) => {
  navLinks.classList.remove("open");
  menuBtnIcon.setAttribute("class", "ri-menu-line");
});

const scrollRevealOption = {
  origin: "bottom",
  distance: "50px",
  duration: 1000,
};

ScrollReveal().reveal(".header__image img", {
  ...scrollRevealOption,
  origin: "right",
});
ScrollReveal().reveal(".header__content p", {
  ...scrollRevealOption,
  delay: 500,
});
ScrollReveal().reveal(".header__content h1", {
  ...scrollRevealOption,
  delay: 1000,
});
ScrollReveal().reveal(".header__btns", {
  ...scrollRevealOption,
  delay: 1500,
});

ScrollReveal().reveal(".destination__card", {
  ...scrollRevealOption,
  interval: 500,
});

ScrollReveal().reveal(".showcase__image img", {
  ...scrollRevealOption,
  origin: "left",
});
ScrollReveal().reveal(".showcase__content h4", {
  ...scrollRevealOption,
  delay: 500,
});
ScrollReveal().reveal(".showcase__content p", {
  ...scrollRevealOption,
  delay: 1000,
});
ScrollReveal().reveal(".showcase__btn", {
  ...scrollRevealOption,
  delay: 1500,
});

ScrollReveal().reveal(".banner__card", {
  ...scrollRevealOption,
  interval: 500,
});

ScrollReveal().reveal(".discover__card", {
  ...scrollRevealOption,
  interval: 500,
});

const swiper = new Swiper(".swiper", {
  slidesPerView: 3,
  spaceBetween: 20,
  loop: true,
});

// ===================================
// BOOKING FORM FUNCTIONALITY
// ===================================

const bookingModal = document.getElementById("bookingModal");
const closeModal = document.getElementById("closeModal");

const tripForm = document.getElementById("tripForm");
const flightForm = document.getElementById("flightForm");

const formTitle = document.getElementById("formTitle");
const formDescription = document.getElementById("formDescription");
const successMessage = document.getElementById("successMessage");

// BOOK TRIP BUTTONS
const bookTripButtons = [
  document.getElementById("bookTripBtn"),
  document.getElementById("bookTripBtnHero"),
  document.getElementById("bookTripNav")
].filter(Boolean);

// BOOK FLIGHT BUTTON
const bookFlightBtn = document.getElementById("bookFlightBtn");

// OPEN TRIP FORM
function openTripForm() {
  bookingModal.classList.add("active");

  tripForm.hidden = false;
  flightForm.hidden = true;

  formTitle.textContent = "Book Your Dream Trip";
  formDescription.textContent =
    "Fill in your details to plan your next adventure.";

  successMessage.textContent = "";
}

// OPEN FLIGHT FORM
function openFlightForm() {
  bookingModal.classList.add("active");

  tripForm.hidden = true;
  flightForm.hidden = false;

  formTitle.textContent = "Book Your Flight";
  formDescription.textContent =
    "Enter your journey details to find your flight.";

  successMessage.textContent = "";
}

// TRIP BUTTON CLICK EVENTS
bookTripButtons.forEach((button) => {
  button.addEventListener("click", (e) => {
    e.preventDefault();
    openTripForm();
  });
});

// FLIGHT BUTTON CLICK EVENT
if (bookFlightBtn) {
  bookFlightBtn.addEventListener("click", openFlightForm);
}

// CLOSE MODAL
function closeBookingModal() {
  bookingModal.classList.remove("active");
}

closeModal.addEventListener("click", closeBookingModal);

// CLOSE MODAL OUTSIDE CLICK
bookingModal.addEventListener("click", (e) => {
  if (e.target === bookingModal) {
    closeBookingModal();
  }
});

// CLOSE MODAL WITH ESCAPE KEY
document.addEventListener("keydown", (e) => {
  if (e.key === "Escape") {
    closeBookingModal();
  }
});

// ===================================
// DATE VALIDATION
// ===================================

const today = new Date().toISOString().split("T")[0];

document
  .querySelectorAll('#bookingModal input[type="date"]')
  .forEach((dateInput) => {
    dateInput.min = today;
  });

// ROUND TRIP RETURN DATE
const journeyType = document.getElementById("journeyType");
const returnDate = document.getElementById("returnDate");
const departureDate = flightForm.querySelector(
  '[name="departureDate"]'
);

journeyType.addEventListener("change", () => {
  if (journeyType.value === "Round Trip") {
    returnDate.disabled = false;
    returnDate.required = true;
  } else {
    returnDate.disabled = true;
    returnDate.required = false;
    returnDate.value = "";
  }
});

// RETURN DATE MUST BE AFTER DEPARTURE DATE
departureDate.addEventListener("change", () => {
  returnDate.min = departureDate.value || today;

  if (
    returnDate.value &&
    returnDate.value < departureDate.value
  ) {
    returnDate.value = "";
  }
});

// ===================================
// TRIP BOOKING SUBMIT
// ===================================

tripForm.addEventListener("submit", (e) => {
  e.preventDefault();

  const tripData = Object.fromEntries(
    new FormData(tripForm).entries()
  );

  console.log("Trip Booking Details:", tripData);

  successMessage.textContent =
    "Your trip booking request has been submitted successfully!";

  tripForm.reset();
});

// ===================================
// FLIGHT BOOKING SUBMIT
// ===================================

flightForm.addEventListener("submit", (e) => {
  e.preventDefault();

  const flightData = Object.fromEntries(
    new FormData(flightForm).entries()
  );

  if (
    flightData.returnDate &&
    flightData.returnDate < flightData.departureDate
  ) {
    alert("Return date cannot be before departure date.");
    return;
  }

  console.log("Flight Booking Details:", flightData);

  successMessage.textContent =
    "Your flight search request has been submitted successfully!";

  flightForm.reset();

  returnDate.disabled = true;
  returnDate.required = false;
});