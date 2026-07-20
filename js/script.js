/*==========================================
 AutoCare Garage
 script.js
==========================================*/

// ================================
// Loading Screen
// ================================

window.addEventListener("load", function () {

    const loader = document.getElementById("loader");

    if (loader) {

        loader.style.opacity = "0";

        setTimeout(() => {

            loader.style.display = "none";

        }, 500);

    }

});

// ================================
// Navbar Scroll
// ================================

const navbar = document.querySelector(".navbar");

window.addEventListener("scroll", () => {

    if (window.scrollY > 50) {

        navbar.style.background = "#111";

        navbar.style.padding = "12px 0";

        navbar.style.boxShadow = "0 5px 20px rgba(0,0,0,.3)";

    } else {

        navbar.style.background = "rgba(0,0,0,.45)";

        navbar.style.padding = "18px 0";

        navbar.style.boxShadow = "none";

    }

});

// ================================
// Smooth Scroll
// ================================

document.querySelectorAll('a[href^="#"]').forEach(anchor => {

    anchor.addEventListener("click", function (e) {

        e.preventDefault();

        const target = document.querySelector(this.getAttribute("href"));

        if (target) {

            target.scrollIntoView({

                behavior: "smooth"

            });

        }

    });

});

// ================================
// Back To Top
// ================================

const topBtn = document.createElement("button");

topBtn.innerHTML = "↑";

topBtn.id = "topBtn";

document.body.appendChild(topBtn);

topBtn.style.position = "fixed";
topBtn.style.right = "20px";
topBtn.style.bottom = "20px";
topBtn.style.width = "50px";
topBtn.style.height = "50px";
topBtn.style.borderRadius = "50%";
topBtn.style.border = "none";
topBtn.style.background = "#dc3545";
topBtn.style.color = "#fff";
topBtn.style.fontSize = "22px";
topBtn.style.cursor = "pointer";
topBtn.style.display = "none";
topBtn.style.zIndex = "9999";

window.addEventListener("scroll", () => {

    if (window.scrollY > 400) {

        topBtn.style.display = "block";

    } else {

        topBtn.style.display = "none";

    }

});

topBtn.addEventListener("click", () => {

    window.scrollTo({

        top: 0,

        behavior: "smooth"

    });

});

// ================================
// Booking Form
// ================================

const form = document.querySelector("form");

if (form) {

    form.addEventListener("submit", function (e) {

        e.preventDefault();

        const input = this.querySelectorAll("input, textarea");

        let valid = true;

        input.forEach(field => {

            if (field.value.trim() === "") {

                field.style.border = "2px solid red";

                valid = false;

            } else {

                field.style.border = "1px solid #ced4da";

            }

        });

        if (!valid) {

            alert("Silakan lengkapi semua data.");

            return;

        }

        alert("Booking berhasil dikirim!");

        this.reset();

    });

}

// ================================
// Counter Animation
// ================================

const counters = document.querySelectorAll(".counter");

counters.forEach(counter => {

    counter.innerText = "0";

    const update = () => {

        const target = +counter.getAttribute("data-target");

        const count = +counter.innerText;

        const increment = target / 100;

        if (count < target) {

            counter.innerText = `${Math.ceil(count + increment)}`;

            setTimeout(update, 20);

        } else {

            counter.innerText = target;

        }

    };

    update();

});

// ================================
// Fade Animation
// ================================

const observer = new IntersectionObserver(entries => {

    entries.forEach(entry => {

        if (entry.isIntersecting) {

            entry.target.classList.add("fade-up");

        }

    });

});

document.querySelectorAll("section").forEach(sec => {

    observer.observe(sec);

});

// ================================
// Card Hover Effect
// ================================

document.querySelectorAll(".layanan").forEach(card => {

    card.addEventListener("mouseenter", () => {

        card.style.transform = "translateY(-10px)";

    });

    card.addEventListener("mouseleave", () => {

        card.style.transform = "translateY(0)";

    });

});

// ================================
// Dark Mode
// ================================

const darkBtn = document.createElement("button");

darkBtn.innerHTML = "🌙";

darkBtn.style.position = "fixed";
darkBtn.style.left = "20px";
darkBtn.style.bottom = "20px";
darkBtn.style.width = "50px";
darkBtn.style.height = "50px";
darkBtn.style.borderRadius = "50%";
darkBtn.style.border = "none";
darkBtn.style.cursor = "pointer";
darkBtn.style.background = "#111";
darkBtn.style.color = "#fff";
darkBtn.style.zIndex = "9999";

document.body.appendChild(darkBtn);

let dark = false;

darkBtn.onclick = () => {

    dark = !dark;

    if (dark) {

        document.body.style.background = "#111";
        document.body.style.color = "#fff";

        document.querySelectorAll(".card").forEach(card => {

            card.style.background = "#222";
            card.style.color = "#fff";

        });

        darkBtn.innerHTML = "☀️";

    } else {

        document.body.style.background = "#f5f5f5";
        document.body.style.color = "#333";

        document.querySelectorAll(".card").forEach(card => {

            card.style.background = "#fff";
            card.style.color = "#333";

        });

        darkBtn.innerHTML = "🌙";

    }

};

// ================================
// Console
// ================================

console.log("AutoCare Garage Loaded Successfully");