// Automatically update copyright year in footer
document.getElementById('year').textContent = new Date().getFullYear();

// Scroll Reveal Animation (Intersection Observer)
document.addEventListener("DOMContentLoaded", function() {
    const reveals = document.querySelectorAll(".reveal");

    const revealOptions = {
        threshold: 0.15, // Trigger when 15% of the element is visible
        rootMargin: "0px 0px -50px 0px"
    };

    const revealOnScroll = new IntersectionObserver(function(
        entries,
        observer
    ) {
        entries.forEach(entry => {
            if (!entry.isIntersecting) {
                return;
            } else {
                entry.target.classList.add("active");
                observer.unobserve(entry.target); // Stop observing once it's revealed
            }
        });
    }, revealOptions);

    reveals.forEach(reveal => {
        revealOnScroll.observe(reveal);
    });
});

// --- Modal (Lightbox) Logic ---
const modal = document.getElementById("imageModal");
const modalImg = document.getElementById("modalImg");
const captionText = document.getElementById("modalCaption");
const closeBtn = document.querySelector(".close-modal");
const projectImages = document.querySelectorAll(".project-image img");

projectImages.forEach(img => {
    img.addEventListener("click", function() {
        modal.style.display = "flex";
        // Small timeout to allow display:flex to apply before adding opacity class for transition
        setTimeout(() => {
            modal.classList.add("show");
        }, 10);
        modalImg.src = this.src;
        
        // Find the title of the project to use as caption
        const projectCard = this.closest('.project-card');
        if (projectCard) {
            const projectTitle = projectCard.querySelector('h3');
            if (projectTitle) {
                captionText.innerHTML = projectTitle.innerText;
            }
        }
    });
});

function closeModal() {
    modal.classList.remove("show");
    setTimeout(() => {
        modal.style.display = "none";
    }, 300); // Wait for transition to finish
}

closeBtn.addEventListener("click", closeModal);

// Close modal when clicking outside the image
modal.addEventListener("click", function(e) {
    if (e.target === modal) {
        closeModal();
    }
});

// Close modal with Escape key
document.addEventListener('keydown', function(e) {
    if (e.key === "Escape" && modal.classList.contains("show")) {
        closeModal();
    }
});

// --- Scroll to Top Logic ---
const scrollTopBtn = document.getElementById("scrollTopBtn");

window.addEventListener("scroll", function() {
    // Show button after scrolling down 300px
    if (document.body.scrollTop > 300 || document.documentElement.scrollTop > 300) {
        scrollTopBtn.style.display = "block";
    } else {
        scrollTopBtn.style.display = "none";
    }
});

scrollTopBtn.addEventListener("click", function() {
    window.scrollTo({
        top: 0,
        behavior: "smooth"
    });
});
