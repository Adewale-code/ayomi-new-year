document.addEventListener("DOMContentLoaded", function () {

    const book = document.getElementById("book");

    const sheets = Array.from(

        document.querySelectorAll(".sheet")

    );

    const nextButton = document.getElementById("nextButton");

    const prevButton = document.getElementById("prevButton");

    const pageCounter = document.getElementById("pageCounter");

    const musicButton = document.getElementById("musicButton");

    const backgroundMusic = document.getElementById("backgroundMusic");

    const backgroundHearts = document.getElementById("backgroundHearts");

    let currentIndex = 0;

    const totalPages = sheets.length;

    /*

       PAGE STACKING

       The first page must always appear above the others.

       When a page flips, it moves behind the remaining pages.

    */

    function arrangePages() {

        sheets.forEach((sheet, index) => {

            sheet.style.zIndex = totalPages - index;

        });

    }

    arrangePages();

    /*

       PAGE COUNTER AND BUTTONS

    */

    function updateNavigation() {

        pageCounter.textContent =

            `Page ${currentIndex + 1} of ${totalPages}`;

        prevButton.disabled = currentIndex === 0;

        nextButton.disabled = currentIndex === totalPages - 1;

    }

    /*

       NEXT PAGE

    */

    let surpriseTimer;

function nextPage() {

    if (currentIndex >= totalPages - 1) {

        return;

    }

    const sheet = sheets[currentIndex];

    sheet.classList.add("flipped");

    sheet.style.zIndex = 0;

    currentIndex++;

    updateNavigation();

    // If she reaches the final page, start the surprise timer.

    if (currentIndex === totalPages - 1) {

        clearTimeout(surpriseTimer);

        surpriseTimer = setTimeout(function () {

            document

                .getElementById("loveSurprise")

                .classList.add("show");

        }, 3000);

    }

}
    /*

       PREVIOUS PAGE

       Restore the page's stacking order before turning it back.

    */

    function previousPage() {

    if (currentIndex <= 0) {

        return;

    }

    // Cancel the surprise if she goes back before it appears.

    clearTimeout(surpriseTimer);

    document

        .getElementById("loveSurprise")

        .classList.remove("show");

    const surpriseCard = document.getElementById("surpriseCard");

    const loveReveal = document.getElementById("loveReveal");

    surpriseCard.style.display = "block";

    loveReveal.classList.remove("active", "visible");

    currentIndex--;

    const sheet = sheets[currentIndex];

    sheet.style.zIndex = totalPages - currentIndex;

    void sheet.offsetWidth;

    sheet.classList.remove("flipped");

    updateNavigation();

}
    /*

       BOOK CLICK NAVIGATION

       Right side = next page.

       Left side = previous page.

    */

    book.addEventListener("click", function (event) {

        const rect = book.getBoundingClientRect();

        const clickPosition = event.clientX - rect.left;

        const middle = rect.width / 2;

        if (clickPosition > middle) {

            nextPage();

        } else {

            previousPage();

        }

    });

    /*

       KEYBOARD NAVIGATION

    */

    document.addEventListener("keydown", function (event) {

        if (event.key === "ArrowRight") {

            nextPage();

        }

        if (event.key === "ArrowLeft") {

            previousPage();

        }

    });

    /*

       BACKGROUND MUSIC

       Browsers may block automatic audio playback.

       We attempt playback immediately, then retry after

       the visitor interacts with the page.

    */

    backgroundMusic.volume = 0.45;

    let musicStarted = false;

    async function startMusic() {

        if (musicStarted) {

            return;

        }

        try {

            await backgroundMusic.play();

            musicStarted = true;

            musicButton.textContent = "♫ Music playing";

        } catch (error) {

            musicButton.textContent = "♫ Tap to play music";

        }

    }

    startMusic();

    /*

       First interaction can unlock music on mobile browsers.

    */

    async function unlockMusic() {

        if (!musicStarted) {

            await startMusic();

        }

    }

    document.addEventListener("click", unlockMusic, { once: true });

    document.addEventListener("touchstart", unlockMusic, { once: true });

    /*

       MUSIC BUTTON

    */

    musicButton.addEventListener("click", async function (event) {

        event.stopPropagation();

        if (backgroundMusic.paused) {

            try {

                await backgroundMusic.play();

                musicStarted = true;

                musicButton.textContent = "♫ Music playing";

            } catch (error) {

                musicButton.textContent = "Music unavailable";

            }

        } else {

            backgroundMusic.pause();

            musicButton.textContent = "♫ Play our song";

        }

    });

    /*

       FLOATING HEARTS

    */

    function createHeart() {

        const heart = document.createElement("span");

        heart.classList.add("floating-heart");

        heart.innerHTML = Math.random() > 0.5 ? "♡" : "♥";

        heart.style.left = Math.random() * 100 + "%";

        heart.style.fontSize =

            (Math.random() * 16 + 12) + "px";

        heart.style.animationDuration =

            (Math.random() * 7 + 7) + "s";

        backgroundHearts.appendChild(heart);

        setTimeout(function () {

            heart.remove();

        }, 15000);

    }

    setInterval(createHeart, 900);

    /*

       INITIAL PAGE STATE

    */

    updateNavigation();

    /*

   SECRET LOVE QUESTION

*/

const yesButton = document.getElementById("yesButton");
const coupleVideo = document.getElementById("coupleVideo");

coupleVideo.play().catch(() => {

    console.log("Video playback requires user interaction.");

});

const surpriseCard = document.getElementById("surpriseCard");

const loveReveal = document.getElementById("loveReveal");

const restartButton = document.getElementById("restartButton");

yesButton.addEventListener("click", function (event) {

    event.stopPropagation();

    // Hide the question.

    surpriseCard.style.display = "none";

    // Reveal the final romantic frame.

    loveReveal.classList.add("active");

    requestAnimationFrame(function () {

        requestAnimationFrame(function () {

            loveReveal.classList.add("visible");

        });

    });

});

/*

   BACK TO THE BEGINNING

*/

restartButton.addEventListener("click", function (event) {

    event.stopPropagation();

    // Close the surprise screen.

    document

        .getElementById("loveSurprise")

        .classList.remove("show");

    // Reset the love question.

    surpriseCard.style.display = "block";

    loveReveal.classList.remove("active", "visible");

    // Turn all pages back to their original positions.

    sheets.forEach(function (sheet, index) {

        sheet.classList.remove("flipped");

        sheet.style.zIndex = totalPages - index;

    });

    // Return to the cover.

    currentIndex = 0;

    updateNavigation();

    // Bring the visitor back to the beginning.

    window.scrollTo({

        top: 0,

        behavior: "smooth"

    });

});

});