const images = document.querySelectorAll(".gallery-item img");
const galleryItems = document.querySelectorAll(".gallery-item");
const filterButtons = document.querySelectorAll(".filter-button");

let currentIndex = 0;
let currentImages = Array.from(images);

// =========================
// LIGHTBOX
// =========================

const lightbox = document.createElement("div");
lightbox.className = "lightbox";

lightbox.innerHTML = `
    <button class="lightbox-close">&times;</button>
    <button class="lightbox-prev">&#10094;</button>
    <img class="lightbox-image" src="" alt="">
    <button class="lightbox-next">&#10095;</button>
`;

document.body.appendChild(lightbox);

const lightboxImage = lightbox.querySelector(".lightbox-image");
const closeButton = lightbox.querySelector(".lightbox-close");
const prevButton = lightbox.querySelector(".lightbox-prev");
const nextButton = lightbox.querySelector(".lightbox-next");


// =========================
// OPEN LIGHTBOX
// =========================

images.forEach((image) => {

    image.addEventListener("click", function () {

        currentImages = Array.from(images).filter((img) => {
            return img.closest(".gallery-item").style.display !== "none";
        });

        currentIndex = currentImages.indexOf(image);

        lightboxImage.src = image.src;
        lightboxImage.alt = image.alt;

        lightbox.classList.add("show");
    });

});


// =========================
// NEXT BUTTON
// =========================

nextButton.addEventListener("click", function () {

    currentIndex++;

    if (currentIndex >= currentImages.length) {
        currentIndex = 0;
    }

    lightboxImage.src = currentImages[currentIndex].src;
    lightboxImage.alt = currentImages[currentIndex].alt;

});


// =========================
// PREVIOUS BUTTON
// =========================

prevButton.addEventListener("click", function () {

    currentIndex--;

    if (currentIndex < 0) {
        currentIndex = currentImages.length - 1;
    }

    lightboxImage.src = currentImages[currentIndex].src;
    lightboxImage.alt = currentImages[currentIndex].alt;

});


// =========================
// CLOSE LIGHTBOX
// =========================

closeButton.addEventListener("click", function () {

    lightbox.classList.remove("show");

});


// Click outside image to close

lightbox.addEventListener("click", function (event) {

    if (event.target === lightbox) {
        lightbox.classList.remove("show");
    }

});


// =========================
// CATEGORY FILTER
// =========================

filterButtons.forEach((button) => {

    button.addEventListener("click", function () {

        // Remove active from all buttons
        filterButtons.forEach((btn) => {
            btn.classList.remove("active");
        });

        // Add active to clicked button
        button.classList.add("active");

        const category = button.textContent.trim();

        galleryItems.forEach((item) => {

            if (category === "All") {

                item.style.display = "block";

            } else {

                const itemCategory = item.dataset.category;

                const buttonCategory = category
                    .toLowerCase()
                    .replace(" & ", "-")
                    .replace(" ", "-");

                if (itemCategory === buttonCategory) {
                    item.style.display = "block";
                } else {
                    item.style.display = "none";
                }

            }

        });

    });

});
// =========================
// SEARCH FUNCTION
// =========================

const searchInput = document.getElementById("searchInput");
const searchButton = document.getElementById("searchButton");

function searchImages() {

    const searchText = searchInput.value.toLowerCase().trim();

    galleryItems.forEach((item) => {

        const image = item.querySelector("img");
        const imageText = image.alt.toLowerCase();
        const category = item.dataset.category.toLowerCase();

        if (
            searchText === "" ||
            imageText.includes(searchText) ||
            category.includes(searchText)
        ) {
            item.style.display = "block";
        } else {
            item.style.display = "none";
        }

    });

}

searchButton.addEventListener("click", searchImages);

searchInput.addEventListener("keyup", function(event) {

    if (event.key === "Enter") {
        searchImages();
    }

});