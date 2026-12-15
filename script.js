
// Welcome message
console.log("Welcome to Vasu Portfolio!");

// Smooth navigation
document.querySelectorAll('nav a').forEach(link => {
    link.addEventListener('click', function() {
        console.log("Navigating to:", this.textContent);
    });
});

// Scroll animation
const sections = document.querySelectorAll('section');

const observer = new IntersectionObserver(entries => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add('show');
        }
    });
}, {
    threshold: 0.15
});

sections.forEach(section => {
    observer.observe(section);
});


const contactForm = document.getElementById("contactForm");

contactForm.addEventListener("submit", function(event) {
    event.preventDefault();

    const name = document.getElementById("name").value;
    const email = document.getElementById("email").value;
    const message = document.getElementById("message").value;

    const subject = encodeURIComponent("New Website Project Enquiry");

    const body = encodeURIComponent(
        "Client Name: " + name +
        "\nClient Email: " + email +
        "\nProject Details: " + message
    );

    window.location.href =
        "mailto:vasunthravenkat17@gmail.com=" +
        subject + "&body=" + body;
});


