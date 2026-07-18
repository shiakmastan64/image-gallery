const images = [
    "Alpine river at sunset glow.png",
    "",
    "images/img3.jpg",
    "images/img4.jpg",
    "images/img5.jpg",
    "images/img6.jpg"
];

let current = 0;

function openLightbox(index) {
    current = index;
    document.getElementById("lightbox").style.display = "flex";
    document.getElementById("lightbox-img").src = images[current];
}

function closeLightbox() {
    document.getElementById("lightbox").style.display = "none";
}

function changeImage(step) {
    current += step;

    if (current >= images.length) {
        current = 0;
    }

    if (current < 0) {
        current = images.length - 1;
    }

    document.getElementById("lightbox-img").src = images[current];
}

function filterSelection(category) {
    let items = document.querySelectorAll(".image");

    items.forEach(function(item) {
        if (category === "all") {
            item.style.display = "block";
        } else {
            if (item.classList.contains(category)) {
                item.style.display = "block";
            } else {
                item.style.display = "none";
            }
        }
    });
}