document.addEventListener("DOMContentLoaded", () => {
    const filterButtons = document.querySelectorAll(".filter-buttons .btn");
    const galleryItems = document.querySelectorAll(".image-grid .image-item");
    const lightbox = document.querySelector(".lightbox");
    const lightboxImg = document.querySelector(".lightbox-img");
    const closeBtn = document.querySelector(".close-btn");
    const prevBtn = document.querySelector(".prev-btn");
    const nextBtn = document.querySelector(".next-btn");

    let currentIndex = 0;
    let visibleImages = [];
    filterButtons.forEach(button => {
        button.addEventListener("click", () => {
            document.querySelector(".filter-buttons .btn.active").classList.remove("active");
            button.classList.add("active");

            const filterValue = button.getAttribute("data-filter");

            galleryItems.forEach(item => {
                if (filterValue === "all" || item.getAttribute("data-category") === filterValue) {
                    item.style.display = "block";
                } else {
                    item.style.display = "none";
                }
            });
            updateVisibleImages();
        });
    });

    function updateVisibleImages() {
        visibleImages = [];
        galleryItems.forEach(item => {
            if (item.style.display !== "none") {
                visibleImages.push(item.querySelector("img"));
            }
        });
    }
    updateVisibleImages(); 

    galleryItems.forEach(item => {
        item.addEventListener("click", () => {
            const clickedImg = item.querySelector("img");
            currentIndex = visibleImages.indexOf(clickedImg);
            showImage(clickedImg.src);
        });
    });

    function showImage(src) {
        lightboxImg.src = src;
        lightbox.classList.add("show");
    }

    closeBtn.addEventListener("click", () => {
        lightbox.classList.remove("show");
    });

    lightbox.addEventListener("click", (e) => {
        if (e.target === lightbox) {
            lightbox.classList.remove("show");
        }
    });

    nextBtn.addEventListener("click", (e) => {
        e.stopPropagation(); 
        currentIndex = (currentIndex + 1) % visibleImages.length;
        lightboxImg.src = visibleImages[currentIndex].src;
    });

    prevBtn.addEventListener("click", (e) => {
        e.stopPropagation();
        currentIndex = (currentIndex - 1 + visibleImages.length) % visibleImages.length;
        lightboxImg.src = visibleImages[currentIndex].src;
    });
});