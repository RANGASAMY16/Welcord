


const pages = document.querySelectorAll('.page');

const mobileMenuButton = document.getElementById('mobile-menu-button');

const mobileMenu = document.getElementById('mobile-menu');

const contactForm = document.getElementById('contact-form');

const formStatus = document.getElementById('form-status');


// Function to switch between pages

function showPage(pageId) {

    pages.forEach(page => {

        if (page.id === pageId) {

            page.classList.remove('hidden');

        } else {

            page.classList.add('hidden');

        }

    });

    window.scrollTo(0, 0); // Scroll to top on page change

}


// Toggle mobile menu

function toggleMobileMenu() {

    mobileMenu.classList.toggle('hidden');

}

mobileMenuButton.addEventListener('click', toggleMobileMenu);


// Contact form submission handler

contactForm.addEventListener('submit', function(e) {

    e.preventDefault();

    formStatus.textContent = 'Sending...';

    formStatus.classList.remove('text-red-500');

    formStatus.classList.add('text-green-500');
    

    // Simulate a form submission

    setTimeout(() => {

        formStatus.textContent = 'Thank you! Your message has been sent.';

        contactForm.reset();

        setTimeout(() => {

            formStatus.textContent = '';

        }, 5000);

    }, 1500);

});



// Initially show the home page

document.addEventListener('DOMContentLoaded', () => {

    showPage('home');

});

