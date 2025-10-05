const button = document.querySelectorAll(".option button");
const cards = document.querySelectorAll(".Pictures")
console.log(button);

button.forEach(btn => {
    btn.addEventListener("click", () =>{

        button.forEach(b => b.classList.remove("all"));

        btn.classList.add("all")
        const category = btn.textContent.toLowerCase();
        // const cards = document.querySelectorAll(".Pictures")


        cards.forEach(card => {
            const span = card.querySelector(".nature").textContent.toLocaleLowerCase();

            if (category === "all" || span === category) {
                card.style.display = "flex";
            }
            else{
                card.style.display = "none";
            }
        });
    });
});

// ---------- FULLSCREEN OPEN ----------
const pictures = document.querySelectorAll(".Pictures");
const fullScreen = document.querySelector(".fullScreen");
const fullImage = document.querySelector(".full-images");
const fullNature = document.querySelector(".full-nature");
const fullHeading = document.querySelector(".full-headingOfPicture");

// card click → fullscreen
pictures.forEach(picture => {
    picture.addEventListener("click", () => {
        const imgSrc = picture.querySelector("img").src;
        const natureText = picture.querySelector(".nature").textContent;
        const headingText = picture.querySelector(".headingOfPicture").textContent;

        fullImage.src = imgSrc;
        fullNature.textContent = natureText;
        fullHeading.textContent = headingText;

        fullScreen.style.display = "flex"; // show fullscreen
    });
});

// ---------- FULLSCREEN CLOSE ----------
const closeBtn = document.querySelector(".close");
closeBtn.addEventListener("click", () => {
    fullScreen.style.display = "none";
});

// (Optional: Next / Prev navigation)
const nextBtn = document.querySelector(".next");
const prevBtn = document.querySelector(".pre");
let currentIndex = 0;

function updateFullScreen(index) {
    const card = cards[index];
    fullImage.src = card.querySelector("img").src;
    fullNature.textContent = card.querySelector(".nature").textContent;
    fullHeading.textContent = card.querySelector(".headingOfPicture").textContent;
}

pictures.forEach((picture, index) => {
    picture.addEventListener("click", () => {
        currentIndex = index;
        updateFullScreen(currentIndex);
        fullScreen.style.display = "flex";
    });
});

nextBtn.addEventListener("click", () => {
    currentIndex = (currentIndex + 1) % cards.length;
    updateFullScreen(currentIndex);
});

prevBtn.addEventListener("click", () => {
    currentIndex = (currentIndex - 1 + cards.length) % cards.length;
    updateFullScreen(currentIndex);
});