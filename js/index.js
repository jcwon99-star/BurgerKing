// LEFT-SWIPER
let leftSwiper = new Swiper('.left-swiper', {
    autoplay: {
        delay: 4000,
        disableOnInteraction: false
    },
    loop : true,

    pagination : {
        el : '.left-swiper-controll .swiper-pagination ',
        clickable :true
    }
});

const autoplayBtn = document.querySelector('.left-swiper-autoplayBtn')

autoplayBtn.addEventListener('click', function() {
    if (leftSwiper.autoplay.running) {
        leftSwiper.autoplay.stop();
        autoplayBtn.classList.add('paused'); 
    } else {
        leftSwiper.autoplay.start();
        autoplayBtn.classList.remove('paused');


    }
});

// GUIDE-SWIPER
const guideElement = document.querySelector('.guide-swiper');

if (guideElement) {
    const guidePagination = guideElement.querySelector('.guide-pagination');

    const guideSwiper = new Swiper(guideElement, {
        direction: 'horizontal',
        loop: true,

        slidesPerView: 1,
        spaceBetween: 0,
        speed: 700,

        autoplay: {
            delay: 3000,
            disableOnInteraction: false,
        },

        pagination: {
           el: '.guide-swiper .guide-pagination',
            clickable: true,
        },
    });
}


// APP
// 앱 내부 화면 자동 전환
document.addEventListener("DOMContentLoaded", function () {
    const screenEl = document.querySelector(
        "#body_layout .inner .app .app-box .left .screen"
    );

    const imgEls = document.querySelectorAll(
        "#body_layout .inner .app .app-box .left .screen img"
    );

    if (!screenEl || imgEls.length === 0) return;

    const scrollUpY = -120; // 화면이 위로 이동할 거리

    let slideIndex = 0; // 현재 표시 중인 이미지
    let isScrolled = false; // 세로 이동 진행 여부

    // 첫 번째 이미지의 너비를 기준으로 이동 거리 설정
    function getSlideWidth() {
        return imgEls[0].getBoundingClientRect().width;
    }

    setInterval(function () {
        const currentImg = imgEls[slideIndex];

        if (!isScrolled) {
            // 현재 화면을 위쪽으로 이동
            currentImg.style.transition = "transform 0.6s";
            currentImg.style.transform = `translateY(${scrollUpY}px)`;

            isScrolled = true;

        } else {
            // 다음 화면이 있으면 오른쪽에서 이어서 표시
            if (slideIndex < imgEls.length - 1) {
                const prevIndex = slideIndex;

                slideIndex++;

                const slideWidth = getSlideWidth();

                screenEl.style.transition = "transform 0.3s";
                screenEl.style.transform =
                    `translateX(${-slideWidth * slideIndex}px)`;

                isScrolled = false;

                // 이동이 완료되면 이전 이미지의 위치를 초기화
                setTimeout(function () {
                    imgEls[prevIndex].style.transition = "none";
                    imgEls[prevIndex].style.transform = "translateY(0)";
                }, 600);

            } else {
                // 마지막 화면까지 확인하면 첫 화면으로 되돌리기
                screenEl.style.transition = "none";
                screenEl.style.transform = "translateX(0px)";

                currentImg.style.transition = "none";
                currentImg.style.transform = "translateY(0px)";

                slideIndex = 0;
                isScrolled = false;
            }
        }
    }, 1500);
});

// TO-TOP
// TOP 버튼 기능
document.addEventListener("DOMContentLoaded", function () {
    const topBtn = document.querySelector("#to-top");
    const footer = document.querySelector("#foot_layout");

    if (!topBtn) return;

    // 스크롤 위치에 따라 TOP 버튼 표시 및 푸터와 겹침 방지
    function handleScroll() {
        const scrollY = window.scrollY;

        // 첫 스크롤 이후 버튼 표시
        if (scrollY > 0) {
            topBtn.classList.add("show");
        } else {
            topBtn.classList.remove("show");
        }

        // 푸터가 화면에 나타나면 버튼을 푸터 위로 이동
        if (footer) {
            const footerTop = footer.getBoundingClientRect().top;
            const windowHeight = window.innerHeight;

            if (footerTop < windowHeight - 20) {
                topBtn.style.bottom = `${windowHeight - footerTop + 20}px`;
            } else {
                topBtn.style.bottom = "20px";
            }
        }
    }

    window.addEventListener("scroll", handleScroll);

    // 버튼 클릭 시 페이지 최상단으로 이동
    topBtn.addEventListener("click", function () {
        window.scrollTo({
            top: 0,
            behavior: "smooth"
        });
    });

    handleScroll();
});