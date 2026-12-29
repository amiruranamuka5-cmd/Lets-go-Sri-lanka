
document.addEventListener("DOMContentLoaded", function () {

    // 1. Welcome Message

    const places = document.querySelector(".places");

    if (places) {
        alert("Welcome to Let's Go Sri Lanka!");
    }


    // 2. Back to Top Button

    const topButton = document.createElement("button");

    topButton.textContent = "Back to Top";
    topButton.type = "button";
    topButton.style.border = "1px solid white";

    document.querySelector("footer").appendChild(topButton);

    topButton.addEventListener("click", function () {
        window.scrollTo({
            top: 0,
            behavior: "smooth"
        });
    });


    // 3. Search Sacred Places

    if (places) {

        const search = document.createElement("input");

        search.type = "search";
        search.placeholder = "Search sacred places...";
        search.setAttribute("aria-label", "Search sacred places");

        search.style.padding = "12px";
        search.style.width = "300px";
        search.style.maxWidth = "100%";
        search.style.borderRadius = "5px";

        places.before(search);

        const links = places.querySelectorAll("a");

        const noResults = document.createElement("p");
        noResults.textContent = "No places found.";
        noResults.style.display = "none";

        places.after(noResults);

        search.addEventListener("input", function () {

            const keyword = search.value.toLowerCase().trim();

            let matches = 0;

            for (let i = 0; i < links.length; i++) {

                const name = links[i].textContent.toLowerCase();

                if (name.includes(keyword)) {
                    links[i].style.display = "";
                    matches++;
                } else {
                    links[i].style.display = "none";
                }

            }

            if (matches === 0) {
                noResults.style.display = "block";
            } else {
                noResults.style.display = "none";
            }

        });

    }


    // 4. Image Slideshow

    const gallery = document.querySelector(".gallery");

    if (gallery) {

        const photos = gallery.querySelectorAll("img");

        let currentImage = 0;

        if (photos.length > 0) {

            const controls = document.createElement("div");
            controls.className = "services";

            const previous = document.createElement("button");
            previous.type = "button";
            previous.textContent = "Previous";

            const next = document.createElement("button");
            next.type = "button";
            next.textContent = "Next";

            const counter = document.createElement("p");

            controls.appendChild(previous);
            controls.appendChild(counter);
            controls.appendChild(next);

            gallery.after(controls);

            function showImage() {

                for (let i = 0; i < photos.length; i++) {

                    photos[i].style.display = "none";
                    photos[i].style.width = "400px";
                    photos[i].style.maxWidth = "100%";

                }

                photos[currentImage].style.display = "block";

                counter.textContent =
                    (currentImage + 1) + " / " + photos.length;

            }

            next.addEventListener("click", function () {

                currentImage++;

                if (currentImage >= photos.length) {
                    currentImage = 0;
                }

                showImage();

            });

            previous.addEventListener("click", function () {

                currentImage--;

                if (currentImage < 0) {
                    currentImage = photos.length - 1;
                }

                showImage();

            });

            showImage();

        }

    }


    // 5. Form Validation

    const form = document.querySelector(".request-form");

    if (form) {

        form.noValidate = true;

        const submitButton = form.querySelector("button[type='submit']");

        submitButton.disabled = false;

        form.addEventListener("submit", function (event) {

            event.preventDefault();

            const name = document.getElementById("name");
            const email = document.getElementById("email");
            const place = document.getElementById("place");
            const message = document.getElementById("message");

            if (name.value.trim() === "") {

                alert("Please enter your name.");
                name.focus();

            } else if (email.value.trim() === "" || !email.validity.valid) {

                alert("Please enter a valid email address.");
                email.focus();

            } else if (place.value === "") {

                alert("Please select a sacred place.");
                place.focus();

            } else if (message.value.trim() === "") {

                alert("Please enter your message.");
                message.focus();

            } else {

                alert("Form validation successful! This is a demo. No information was sent.");

            }

        });

    }

});
