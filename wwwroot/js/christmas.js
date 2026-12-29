
// ==================================
// LẤY CÁC PHẦN TỬ HTML
// ==================================

const welcomeScreen = document.getElementById("welcomeScreen");

const transitionScreen = document.getElementById("transitionScreen");

const letterScreen = document.getElementById("letterScreen");

const openButton = document.getElementById("openCard");

const envelope = document.getElementById("envelope");

const letter = document.getElementById("letter");

const snowContainer = document.getElementById("snow");


// ==================================
// TẠO HIỆU ỨNG TUYẾT RƠI
// ==================================

for (let i = 0; i < 80; i++) {

    const snow = document.createElement("span");

    snow.className = "snowflake";

    snow.innerHTML = "❄";

    snow.style.left = Math.random() * 100 + "%";

    snow.style.fontSize =
        (Math.random() * 12 + 8) + "px";

    snow.style.opacity =
        Math.random() * 0.8 + 0.2;

    snow.style.animationDuration =
        (Math.random() * 8 + 5) + "s";

    snow.style.animationDelay =
        Math.random() * 8 + "s";

    snowContainer.appendChild(snow);
}


// ==================================
// XỬ LÝ NÚT MỞ THIỆP
// ==================================

let isOpening = false;

openButton.addEventListener("click", function () {

    if (isOpening) {
        return;
    }

    isOpening = true;

    openButton.disabled = true;


    // Bước 1: Làm mờ màn hình cây thông

    welcomeScreen.classList.add("fade-out");


    setTimeout(function () {

        welcomeScreen.classList.remove("active");


        // Bước 2: Hiện phong bì

        transitionScreen.classList.add("active");


        // Bước 3: Mở phong bì

        setTimeout(function () {

            envelope.classList.add("open");

        }, 500);


        // Bước 4: Phong bì bay đi

        setTimeout(function () {

            envelope.classList.add("fly-away");

        }, 2200);


        // Bước 5: Hiện lá thư

        setTimeout(function () {

            transitionScreen.classList.remove("active");

            letterScreen.classList.add("active");


            setTimeout(function () {

                letter.classList.add("show");


                // Bước 6: Hiện bốn nhân vật meme

                setTimeout(function () {

                    letterScreen.classList.add("cats-active");

                }, 500);

            }, 200);

        }, 3300);

    }, 800);

});
