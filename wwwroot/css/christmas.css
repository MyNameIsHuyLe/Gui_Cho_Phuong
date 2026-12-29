
/* ==================================
   CÀI ĐẶT CHUNG
================================== */

* {
    margin: 0;
    padding: 0;
    box-sizing: border-box;
}

body {
    width: 100%;
    min-height: 100vh;
    overflow: hidden;
    font-family: 'Segoe UI', sans-serif;
    background: radial-gradient(circle at center, #164b3b, #071c19 70%, #020b0a);
    color: white;
}

.screen {
    position: absolute;
    inset: 0;
    width: 100%;
    height: 100vh;
    display: none;
    justify-content: center;
    align-items: center;
    overflow: hidden;
}

    .screen.active {
        display: flex;
    }

.fade-out {
    animation: fadeOut 0.8s forwards;
}

@keyframes fadeOut {
    to {
        opacity: 0;
        transform: scale(1.1);
    }
}


/* ==================================
   TUYẾT RƠI
================================== */

#snow {
    position: fixed;
    inset: 0;
    pointer-events: none;
    z-index: 100;
    overflow: hidden;
}

.snowflake {
    position: absolute;
    top: -30px;
    color: white;
    animation: snowFall linear infinite;
    user-select: none;
}

@keyframes snowFall {
    from {
        transform: translateY(-20px) rotate(0deg);
    }

    to {
        transform: translateY(110vh) rotate(360deg);
    }
}


/* ==================================
   MÀN HÌNH CHÀO MỪNG
================================== */

#welcomeScreen {
    background: radial-gradient(circle at center, rgba(28, 100, 70, 0.5), transparent 60%);
}

.welcome-content {
    position: relative;
    display: flex;
    flex-direction: column;
    align-items: center;
    z-index: 2;
}

.welcome-title {
    margin-top: 25px;
    font-size: clamp(30px, 6vw, 55px);
    color: #ffe9a6;
    text-shadow: 0 0 10px #ffc857, 0 0 30px rgba(255, 200, 87, 0.5);
    animation: titleGlow 2s ease-in-out infinite alternate;
}

.welcome-subtitle {
    margin-top: 12px;
    font-size: 16px;
    color: #e5f5e9;
    letter-spacing: 2px;
}

@keyframes titleGlow {
    from {
        text-shadow: 0 0 10px #ffc857;
    }

    to {
        text-shadow: 0 0 20px #ffc857, 0 0 40px #ffdf91;
    }
}


/* ==================================
   CÂY THÔNG NOEL
================================== */

.tree-container {
    position: relative;
    width: 280px;
    height: 340px;
    animation: treeAppear 1.5s ease forwards;
}

@keyframes treeAppear {
    from {
        opacity: 0;
        transform: translateY(40px) scale(0.8);
    }

    to {
        opacity: 1;
        transform: translateY(0) scale(1);
    }
}

.tree {
    position: absolute;
    left: 50%;
    transform: translateX(-50%);
    width: 0;
    height: 0;
    border-left: solid transparent;
    border-right: solid transparent;
    filter: drop-shadow(0 8px 5px rgba(0,0,0,0.3));
}

.tree-top {
    top: 38px;
    border-left-width: 55px;
    border-right-width: 55px;
    border-bottom: 100px solid #1d9b55;
}

.tree-middle {
    top: 100px;
    border-left-width: 90px;
    border-right-width: 90px;
    border-bottom: 125px solid #117b43;
}

.tree-bottom {
    top: 175px;
    border-left-width: 125px;
    border-right-width: 125px;
    border-bottom: 135px solid #095d35;
}

.tree-trunk {
    position: absolute;
    width: 35px;
    height: 45px;
    background: #70452b;
    bottom: 0;
    left: 50%;
    transform: translateX(-50%);
    border-radius: 3px;
}

.tree-star {
    position: absolute;
    top: -5px;
    left: 50%;
    transform: translateX(-50%);
    color: #ffdf65;
    font-size: 50px;
    z-index: 5;
    animation: starTwinkle 1.5s infinite alternate;
    text-shadow: 0 0 20px gold;
}

@keyframes starTwinkle {
    from {
        transform: translateX(-50%) scale(0.9);
        opacity: 0.7;
    }

    to {
        transform: translateX(-50%) scale(1.2);
        opacity: 1;
    }
}


/* ==================================
   ĐÈN CÂY THÔNG
================================== */

.tree-lights {
    position: absolute;
    inset: 0;
    z-index: 3;
}

    .tree-lights span {
        position: absolute;
        width: 9px;
        height: 9px;
        border-radius: 50%;
        background: #fff5a3;
        box-shadow: 0 0 12px 4px #ffe66d;
        animation: lightBlink 1s infinite alternate;
    }

        .tree-lights span:nth-child(1) {
            top: 95px;
            left: 115px;
        }

        .tree-lights span:nth-child(2) {
            top: 130px;
            left: 165px;
            background: #ff7b7b;
            box-shadow: 0 0 12px #ff5252;
            animation-delay: .3s;
        }

        .tree-lights span:nth-child(3) {
            top: 155px;
            left: 95px;
            background: #7be7ff;
            box-shadow: 0 0 12px #00d9ff;
            animation-delay: .6s;
        }

        .tree-lights span:nth-child(4) {
            top: 185px;
            left: 190px;
            animation-delay: .2s;
        }

        .tree-lights span:nth-child(5) {
            top: 220px;
            left: 75px;
            background: #ff7b7b;
            box-shadow: 0 0 12px #ff5252;
            animation-delay: .5s;
        }

        .tree-lights span:nth-child(6) {
            top: 245px;
            left: 165px;
            animation-delay: .7s;
        }

        .tree-lights span:nth-child(7) {
            top: 170px;
            left: 140px;
            background: #ffb3e6;
            box-shadow: 0 0 12px #ff65c5;
            animation-delay: .4s;
        }

        .tree-lights span:nth-child(8) {
            top: 275px;
            left: 125px;
            background: #7be7ff;
            box-shadow: 0 0 12px #00d9ff;
            animation-delay: .8s;
        }

        .tree-lights span:nth-child(9) {
            top: 115px;
            left: 145px;
            animation-delay: .1s;
        }

        .tree-lights span:nth-child(10) {
            top: 205px;
            left: 135px;
            background: #ff7b7b;
            box-shadow: 0 0 12px #ff5252;
            animation-delay: .6s;
        }

        .tree-lights span:nth-child(11) {
            top: 250px;
            left: 195px;
            animation-delay: .3s;
        }

        .tree-lights span:nth-child(12) {
            top: 285px;
            left: 90px;
            background: #ffb3e6;
            box-shadow: 0 0 12px #ff65c5;
            animation-delay: .5s;
        }

@keyframes lightBlink {
    from {
        opacity: 0.3;
        transform: scale(0.7);
    }

    to {
        opacity: 1;
        transform: scale(1.4);
    }
}


/* ==================================
   DÂY KIM TUYẾN
================================== */

.garland {
    position: absolute;
    left: 50%;
    border: 3px solid transparent;
    border-bottom-color: #f4cf55;
    border-radius: 50%;
    z-index: 4;
}

.garland-one {
    top: 115px;
    width: 110px;
    height: 50px;
    transform: translateX(-50%) rotate(-10deg);
}

.garland-two {
    top: 180px;
    width: 175px;
    height: 65px;
    transform: translateX(-50%) rotate(8deg);
}

.garland-three {
    top: 250px;
    width: 230px;
    height: 70px;
    transform: translateX(-50%) rotate(-5deg);
}


/* ==================================
   QUẢ CHÂU
================================== */

.ornaments {
    position: absolute;
    inset: 0;
    z-index: 4;
}

.ornament {
    position: absolute;
    width: 14px;
    height: 14px;
    border-radius: 50%;
    box-shadow: inset -3px -3px 5px rgba(0,0,0,0.3), 0 0 8px currentColor;
    animation: ornamentSwing 2s ease-in-out infinite alternate;
}

    .ornament.red {
        background: #e83f4f;
    }

    .ornament.gold {
        background: #ffdc68;
    }

    .ornament.blue {
        background: #4ddcff;
    }

    .ornament.pink {
        background: #ff8bd6;
    }

    .ornament:nth-child(1) {
        top: 150px;
        left: 95px;
    }

    .ornament:nth-child(2) {
        top: 185px;
        left: 185px;
    }

    .ornament:nth-child(3) {
        top: 225px;
        left: 75px;
    }

    .ornament:nth-child(4) {
        top: 250px;
        left: 180px;
    }

    .ornament:nth-child(5) {
        top: 285px;
        left: 125px;
    }

    .ornament:nth-child(6) {
        top: 115px;
        left: 160px;
    }

@keyframes ornamentSwing {
    from {
        transform: rotate(-15deg);
    }

    to {
        transform: rotate(15deg);
    }
}


/* ==================================
   HỘP QUÀ
================================== */

.gift {
    position: absolute;
    right: -100px;
    bottom: 35px;
    width: 75px;
    height: 75px;
    animation: giftBounce 2s infinite ease-in-out;
}

.gift-box {
    position: absolute;
    bottom: 0;
    width: 75px;
    height: 55px;
    background: #d72f48;
    border-radius: 5px;
}

.gift-lid {
    position: absolute;
    top: 12px;
    left: -5px;
    width: 85px;
    height: 15px;
    background: #ff5368;
    border-radius: 4px;
}

.gift-ribbon {
    position: absolute;
    width: 12px;
    height: 60px;
    background: #ffdf75;
    left: 32px;
    bottom: 0;
}

.gift-bow {
    position: absolute;
    width: 35px;
    height: 18px;
    left: 20px;
    top: 0;
    border: 7px solid #ffdf75;
    border-radius: 50%;
}

@keyframes giftBounce {
    0%, 100% {
        transform: translateY(0) rotate(0);
    }

    50% {
        transform: translateY(-12px) rotate(5deg);
    }
}


/* ==================================
   NÚT MỞ THIỆP
================================== */

.open-button {
    margin-top: 30px;
    padding: 15px 35px;
    border: 2px solid #ffe5a0;
    border-radius: 40px;
    background: linear-gradient(135deg, #c52b45, #861b36);
    color: white;
    font-size: 18px;
    font-weight: bold;
    cursor: pointer;
    box-shadow: 0 0 20px rgba(255, 200, 100, 0.3);
    transition: 0.3s;
}

    .open-button:hover {
        transform: scale(1.1);
        box-shadow: 0 0 30px rgba(255, 200, 100, 0.7);
    }

    .open-button:disabled {
        opacity: 0.6;
        cursor: default;
    }


/* ==================================
   MÀN HÌNH CHUYỂN CẢNH
================================== */

#transitionScreen {
    background: radial-gradient(circle, #174b3a, #061b17);
}

.transition-content {
    display: flex;
    flex-direction: column;
    align-items: center;
}

.transition-text {
    font-size: 24px;
    margin-bottom: 45px;
    color: #ffe7ad;
    animation: textGlow 2s infinite alternate;
}

@keyframes textGlow {
    to {
        text-shadow: 0 0 20px gold;
    }
}


/* ==================================
   PHONG BÌ
================================== */

.envelope {
    position: relative;
    width: 260px;
    height: 175px;
    perspective: 1000px;
    transition: transform 1s;
}

.envelope-back {
    position: absolute;
    inset: 0;
    background: #f6e2b9;
    border-radius: 5px;
    z-index: 1;
}

.envelope-letter {
    position: absolute;
    left: 20px;
    bottom: 10px;
    width: 220px;
    height: 145px;
    background: white;
    z-index: 2;
    transition: transform 1s;
}

.envelope-front {
    position: absolute;
    inset: 0;
    background: #d84b5c;
    clip-path: polygon(0 0, 50% 55%, 100% 0, 100% 100%, 0 100%);
    z-index: 4;
}

.envelope-flap {
    position: absolute;
    inset: 0;
    background: #ff7181;
    clip-path: polygon(0 0, 100% 0, 50% 65%);
    transform-origin: top;
    transition: transform 0.8s ease;
    z-index: 5;
}

.envelope-heart {
    position: absolute;
    top: 75px;
    left: 50%;
    transform: translateX(-50%);
    color: white;
    font-size: 35px;
    z-index: 6;
}

.envelope.open .envelope-flap {
    transform: rotateX(180deg);
    z-index: 1;
}

.envelope.open .envelope-letter {
    transform: translateY(-85px);
}

.envelope.fly-away {
    animation: envelopeFly 1s forwards;
}

@keyframes envelopeFly {
    to {
        opacity: 0;
        transform: translateY(-150px) scale(0.5) rotate(15deg);
    }
}


/* ==================================
   MÀN HÌNH LÁ THƯ
================================== */

#letterScreen {
    background: radial-gradient(circle at center, rgba(26, 79, 59, 0.8), #061a16);
    padding: 30px;
}

.letter {
    position: relative;
    z-index: 3;
    width: min(550px, 90vw);
    max-height: 85vh;
    overflow-y: auto;
    padding: 40px 35px;
    border-radius: 12px;
    color: #483321;
    background: linear-gradient(135deg, #fff8e8, #f7e6c8);
    box-shadow: 0 0 30px rgba(255, 218, 140, 0.3), 0 15px 50px rgba(0,0,0,0.4);
    opacity: 0;
    transform: translateY(50px) scale(0.9);
    transition: all 1s ease;
}

    .letter.show {
        opacity: 1;
        transform: translateY(0) scale(1);
    }

.letter-heading {
    text-align: center;
    font-size: 30px;
    color: #b52e43;
    margin-bottom: 20px;
}

.letter-decoration {
    text-align: center;
    font-size: 25px;
    color: #d7a640;
    margin-bottom: 10px;
}

.letter-divider {
    width: 65%;
    height: 2px;
    background: #d7a640;
    margin: 0 auto 25px;
}

.letter-content {
    font-size: 16px;
    line-height: 1.9;
    margin-bottom: 16px;
    text-align: left;
}

.letter-signature {
    margin-top: 25px;
    text-align: right;
    font-size: 19px;
    font-style: italic;
    color: #a52d43;
}

.letter-footer {
    margin-top: 30px;
    text-align: center;
    font-size: 12px;
    color: #a68a5a;
}


/* ==================================
   BỐN NHÂN VẬT MEME
================================== */

.cat-decorations {
    position: absolute;
    inset: 0;
    z-index: 5;
    pointer-events: none;
    opacity: 0;
}

#letterScreen.cats-active .cat-decorations {
    opacity: 1;
}

.cat-wrapper {
    position: absolute;
    width: 150px;
    height: 150px;
    opacity: 0;
}

.cat-sticker {
    width: 100%;
    height: 100%;
    object-fit: contain;
    display: block;
}


/* Mèo Oiia */

.cat-left {
    top: 12%;
    left: 4%;
}

.cat-image-oiia {
    animation: oiiaSpin 3s linear infinite;
}

@keyframes oiiaSpin {
    from {
        transform: rotate(0deg);
    }

    to {
        transform: rotate(360deg);
    }
}


/* Chó nhe răng cười */

.cat-right {
    top: 12%;
    right: 4%;
}

.cat-image-dog {
    animation: dogSmile 2.8s ease-in-out infinite;
    transform-origin: center bottom;
}

@keyframes dogSmile {
    0%, 100% {
        transform: rotate(-8deg) translateY(0);
    }

    50% {
        transform: rotate(8deg) translateY(-10px);
    }
}


/* Mèo mặt sốc */

.cat-bottom-left {
    bottom: 5%;
    left: 5%;
}

.cat-image-shocked {
    animation: shockedBounce 2s ease-in-out infinite;
}

@keyframes shockedBounce {
    0%, 100% {
        transform: translateY(0) scale(1);
    }

    50% {
        transform: translateY(-12px) scale(1.05);
    }
}


/* Mèo cầm bông hoa */

.cat-bottom-right {
    bottom: 5%;
    right: 5%;
}

.cat-image-flower {
    animation: flowerOffer 2.5s ease-in-out infinite;
    transform-origin: center bottom;
}

@keyframes flowerOffer {
    0%, 100% {
        transform: rotate(-5deg) translateY(0);
    }

    50% {
        transform: rotate(7deg) translateY(-12px);
    }
}


/* ==================================
   HIỆU ỨNG CÁC NHÂN VẬT XUẤT HIỆN
================================== */

#letterScreen.cats-active .cat-left {
    animation: enterLeft 1s ease forwards, floatLeft 3s ease-in-out 1s infinite;
}

#letterScreen.cats-active .cat-right {
    animation: enterRight 1s ease forwards, floatRight 3s ease-in-out 1s infinite;
}

#letterScreen.cats-active .cat-bottom-left {
    animation: enterBottom 1s ease forwards, floatLeft 3s ease-in-out 1s infinite;
}

#letterScreen.cats-active .cat-bottom-right {
    animation: enterBottom 1s ease forwards, floatRight 3s ease-in-out 1s infinite;
}

#letterScreen.cats-active .cat-left {
    animation-delay: 0s, 1s;
}

#letterScreen.cats-active .cat-right {
    animation-delay: 0.3s, 1.3s;
}

#letterScreen.cats-active .cat-bottom-left {
    animation-delay: 0.6s, 1.6s;
}

#letterScreen.cats-active .cat-bottom-right {
    animation-delay: 0.9s, 1.9s;
}

@keyframes enterLeft {
    from {
        opacity: 0;
        transform: translateX(-100px);
    }

    to {
        opacity: 1;
        transform: translateX(0);
    }
}

@keyframes enterRight {
    from {
        opacity: 0;
        transform: translateX(100px);
    }

    to {
        opacity: 1;
        transform: translateX(0);
    }
}

@keyframes enterBottom {
    from {
        opacity: 0;
        transform: translateY(100px);
    }

    to {
        opacity: 1;
        transform: translateY(0);
    }
}

@keyframes floatLeft {
    0%, 100% {
        translate: 0 0;
    }

    50% {
        translate: 0 -10px;
    }
}

@keyframes floatRight {
    0%, 100% {
        translate: 0 0;
    }

    50% {
        translate: 0 10px;
    }
}


/* ==================================
   ĐIỀU CHỈNH ĐIỆN THOẠI
================================== */

@media (max-width: 600px) {

    .tree-container {
        transform: scale(0.8);
        margin-bottom: -35px;
    }

    .gift {
        right: -55px;
        transform: scale(0.7);
    }

    .welcome-title {
        font-size: 32px;
    }

    .welcome-subtitle {
        font-size: 13px;
    }

    .letter {
        width: 88vw;
        padding: 30px 22px;
        max-height: 75vh;
    }

    .letter-heading {
        font-size: 24px;
    }

    .letter-content {
        font-size: 14px;
    }

    .cat-wrapper {
        width: 90px;
        height: 90px;
    }

    .cat-left {
        top: 5%;
        left: 1%;
    }

    .cat-right {
        top: 5%;
        right: 1%;
    }

    .cat-bottom-left {
        bottom: 2%;
        left: 1%;
    }

    .cat-bottom-right {
        bottom: 2%;
        right: 1%;
    }
}

@media (prefers-reduced-motion: reduce) {
    .snowflake,
    .tree-star,
    .tree-lights span,
    .ornament,
    .gift,
    .cat-sticker {
        animation-duration: 8s;
    }
}
