let username = document.getElementById('username');
let password = document.getElementById('password');
let loginBtn = document.getElementById('login-btn');
let loginForm = document.getElementById('login-form');

if (loginForm) {
  loginBtn.addEventListener('click', function () {
      let user = username.value.trim();
      let pass = password.value.trim();

      if (user === 'customer' && pass === '12345') {
          window.location.href = "home.html"; 
      }

      if (user === 'admin' && pass === '12345') {
          window.location.href = "admin.html"; 
      } 
      

  });

  loginForm.addEventListener('submit', function (event) {
      event.preventDefault(); 
      loginBtn.click(); 
  });
}

const toggleBtn = document.getElementById("toggleSidebar");
const sidebar = document.getElementById("sidebar");
const mainContainer = document.querySelector(".main-container");


if (toggleBtn) {
  toggleBtn.addEventListener("click", () => {
    sidebar.classList.toggle("active");
    if (mainContainer) {
      mainContainer.classList.toggle("active");
      
      
    }
  });
}
const menuLinks = document.querySelectorAll(".sidebar-menu a");

menuLinks.forEach(link => {
  link.addEventListener("click", function (event) {
    event.preventDefault(); 

    let target = this.textContent.trim();
    

    if (target === "Vehicles") {
      window.location.href = "vehicles.html";
    } else if (target === "Home") {
      window.location.href = "home.html";
    } else if (target === "Reservation") {
      window.location.href = "reservation.html";
    } else if (target === "Settings") {
      window.location.href = "settings.html";
    } else if (target === "Payment Details") {
      window.location.href = "payment.html";
    } else if (target === "Transactions") {
      window.location.href = "transaction.html";
    } else if (target === "Car Report") {
      window.location.href = "carreport.html";
    } else if (target === "Logout") {
      window.location.href = "login.html";
    }
  });
});

let currentPage = window.location.pathname.split("/").pop();
menuLinks.forEach(link => {
  link.classList.remove("active"); 

  if (
    (currentPage === "home.htm" && link.textContent.trim() === "Home") ||
    (currentPage === "vehicles.htm" && link.textContent.trim() === "Vehicles") ||
    (currentPage === "bookings.htm" && link.textContent.trim() === "My Bookings") ||
    (currentPage === "settings.htm" && link.textContent.trim() === "Settings") ||
    (currentPage === "payment.htm" && link.textContent.trim() === "Payment Details") ||
    (currentPage === "transactions.htm" && link.textContent.trim() === "Transactions") ||
    (currentPage === "carreport.htm" && link.textContent.trim() === "Car Report")
  ) {
    link.classList.add("active");
    
  }
});
const navbarLinks = document.querySelectorAll(".navbar-links a");

navbarLinks.forEach(link => {
  link.addEventListener("click", function (event) {
    event.preventDefault();

    let target = this.textContent.trim();

    if (target === "Home") {
      window.location.href = "home.html";
    } else if (target === "Car Report") {
      window.location.href = "carreport.html";
    } else if (target === "Logout") {
      window.location.href = "login.html";
    }
    
  });
});
navbarLinks.forEach(link => {
  link.classList.remove("active");

  if (
    (currentPage === "home.htm" && link.textContent.trim() === "Home") ||
    (currentPage === "carreport.htm" && link.textContent.trim() === "Car Report")
  ) {
    link.classList.add("active");
  }
});

    document.querySelectorAll('input[name="paymentMethod"]').forEach((radio) => {
  radio.addEventListener("change", function() {
    document.querySelectorAll('.payment-fields').forEach(div => {
      div.style.display = "none";
    });
    document.getElementById(this.value + "Fields").style.display = "block";
  });
});

