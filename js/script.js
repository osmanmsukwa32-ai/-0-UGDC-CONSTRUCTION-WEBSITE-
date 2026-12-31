/* =================================
   UGDC PROJECT 09
   CONSTRUCTION WEBSITE JAVASCRIPT
================================= */

// 1. MOBILE MENU

function toggleMenu() {

    const navbar = document.getElementById("navbar");

    navbar.classList.toggle("active");

}


// 2. CLOSE MENU AFTER CLICKING LINK

const navLinks = document.querySelectorAll("#navbar a");

navLinks.forEach(function(link) {

    link.addEventListener("click", function() {

        document.getElementById("navbar")
        .classList.remove("active");

    });

});


// 3. CONSTRUCTION QUOTE REQUEST

const quoteForm = document.getElementById("quoteForm");

if (quoteForm) {

    quoteForm.addEventListener("submit", function(event) {

        event.preventDefault();

        const name = document.getElementById("customerName").value;

        const phone = document.getElementById("customerPhone").value;

        const service = document.getElementById("serviceType").value;

        const details = document.getElementById("projectDetails").value;


        if (!name || !phone || !service || !details) {

            alert("Please fill in all required fields.");

            return;

        }


        const message =
`UGDC CONSTRUCTION QUOTE REQUEST

Customer Name: ${name}

Phone Number: ${phone}

Service Required: ${service}

Project Details: ${details}

I would like to receive a quotation for this project.`;


        // REPLACE WITH REAL COMPANY WHATSAPP NUMBER

        const constructionPhone = "265894030557";


        const whatsappURL =
        "https://wa.me/" + constructionPhone +
        "?text=" + encodeURIComponent(message);


        window.location.href = whatsappURL;

    });

}


// 4. WEBSITE LOADED

console.log("UGDC Construction Website Loaded Successfully!");
