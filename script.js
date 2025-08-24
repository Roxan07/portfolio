// Scroll To Top Button
const scrollTopBtn = document.getElementById("scrollTopBtn");

// Show button when scrolling down
window.addEventListener("scroll", () => {
    if (document.body.scrollTop > 200 || document.documentElement.scrollTop > 200) {
        scrollTopBtn.style.display = "flex";
        scrollTopBtn.style.opacity = "1";
    } else {
        scrollTopBtn.style.opacity = "0";
        setTimeout(() => {
            if (document.body.scrollTop <= 200 && document.documentElement.scrollTop <= 200) {
                scrollTopBtn.style.display = "none";
            }
        }, 300); // Wait for fade-out
    }
});

// Smooth scroll to top
scrollTopBtn.addEventListener("click", () => {
    window.scrollTo({
        top: 0,
        behavior: "smooth"
    });
});
