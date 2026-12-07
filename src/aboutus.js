gsap.registerPlugin(ScrollTrigger);
// ------------ baner -------------

    const items1 = document.querySelectorAll('.stat-item');
    const separators = document.querySelectorAll('.separator');

    gsap.set(items1, { opacity: 0, y: 30 });
    gsap.set(separators, { opacity: 0, scaleY: 0 });

    const tl = gsap.timeline({
        scrollTrigger: {
            trigger: '.banner',
            start: 'top 80%',
            end: 'bottom 20%',
            toggleActions: 'play none none reverse'
        }
    });

    const animOrder = [6, 5, 4, 3, 2, 1, 0];

    animOrder.forEach((index, i) => {
        const el = document.querySelector(`[data-index="${index}"]`);
        if (el.classList.contains('stat-item')) {
            tl.to(el, {
                opacity: 1,
                y: 0,
                duration: 0.7,
                ease: 'power3.out'
            }, i * 0.15);
        } else if (el.classList.contains('separator')) {
            tl.to(el, {
                opacity: 1,
                scaleY: 1,
                duration: 0.5,
                ease: 'power2.out',
                transformOrigin: 'top center'
            }, i * 0.15 - 0.05);
        }
    });

    gsap.to('.separator-glow', {
        opacity: 0.5,
        duration: 2,
        repeat: -1,
        yoyo: true,
        ease: 'sine.inOut',
        stagger: 0.3
    });












// ------ company purpose -------


let progress;
let li1 = document.querySelector('.li-1');
let li2 = document.querySelector('.li-2');
let li3 = document.querySelector('.li-3');
let companyWrapper = document.querySelector('.company-purpose-text-wrapper');
let div1 = document.querySelector('.div-1');
let div2 = document.querySelector('.div-2');
let div3 = document.querySelector('.div-3');
let companyTitel = document.querySelector(".company-purpose-li-titel");
let companyImage = document.querySelector(".company-purpose-img");
let companyNumber = document.querySelector(".company-purpose-number");
let companySvg = document.querySelector(".company-purpose-li-svg");

let companyTitel2 = document.querySelector(".company-purpose-li-titel2");
let companyImage2 = document.querySelector(".company-purpose-img2");
let companyNumber2 = document.querySelector(".company-purpose-number2");
let companySvg2 = document.querySelector(".company-purpose-li-svg2");

let companyTitel3 = document.querySelector(".company-purpose-li-titel3");
let companyImage3 = document.querySelector(".company-purpose-img3");
let companyNumber3 = document.querySelector(".company-purpose-number3");
let companySvg3 = document.querySelector(".company-purpose-li-svg3");

const section = document.querySelector('.company-purpose-container');
function getSectionScrollProgress(section) {
  const rect = section.getBoundingClientRect();
  const viewportHeight = window.innerHeight;

  const start = viewportHeight;
  const end = -rect.height;

  const progress = (start - rect.top) / (start - end);

  return Math.min(Math.max(progress, 0), 1);
}

const translateYPic = -100;
const translateY = -7;
const translateY2= window.innerWidth < 555 ? -35 : -28;
// const translateY3 = window.innerWidth < 403 ? -51 : window.innerWidth < 555 ? -75 : -58;
const translateY3 =
  window.innerWidth <= 376 ? -61 :
  window.innerWidth < 403 ? -51 :
  window.innerWidth < 555 ? -52 :
  -58;
// window.addEventListener('scroll', () => {
//   progress = getSectionScrollProgress(section);
//   console.log(progress); // 0 → 1 within this section
//   li1.style.opacity = '0.3';
//   li2.style.opacity = '0.3';
//   li3.style.opacity = '0.3';

//   // div1.style.transform = 'translateY(0)';
//   // div2.style.transform = 'translateY(0)';
// //   div1.style.transform = 'translateY(0)';
// //   div2.style.transform = 'translateY(0)';
// //   div3.style.transform = 'translateY(0)';

//   if (progress > 0.2 && progress < 0.4) {
//     li1.style.opacity = '1';
//     companyWrapper.style.transform = `translateY(${translateY}rem)`;

//     companyTitel.classList.add("fade-in");
//     companyImage.classList.add("fade-in");
//     companyNumber.classList.add("fade-in");
//     companySvg.classList.add("rotate-in");

//     companyTitel2.classList.remove("fade-in");
//     companyImage2.classList.remove("fade-in");
//     companyNumber2.classList.remove("fade-in");
//     companySvg2.classList.remove("rotate-in");

//     companyTitel3.classList.remove("fade-in");
//     companyImage3.classList.remove("fade-in");
//     companyNumber3.classList.remove("fade-in");
//     companySvg3.classList.remove("rotate-in");

//   } else if (progress > 0.4 && progress < 0.6) {
//     li2.style.opacity = '1';
//     companyWrapper.style.transform = `translateY(${translateY2}rem)`;
//     // div1.style.transform = `translateY(${translateYPic}vh)`;
//     // div2.style.transform = `translateY(${translateYPic}vh)`;

//     companyTitel.classList.remove("fade-in");
//     companyImage.classList.remove("fade-in");
//     companyNumber.classList.remove("fade-in");
//     companySvg.classList.remove("rotate-in");

//     companyTitel2.classList.add("fade-in");
//     companyImage2.classList.add("fade-in");
//     companyNumber2.classList.add("fade-in");
//     companySvg2.classList.add("rotate-in");

//     companyTitel3.classList.remove("fade-in");
//     companyImage3.classList.remove("fade-in");
//     companyNumber3.classList.remove("fade-in");
//     companySvg3.classList.remove("rotate-in");


//   } else if (progress >= 0.6) {
//     li3.style.opacity = '1';
//     companyWrapper.style.transform = `translateY(${translateY3}rem)`;
//     div3.style.transform = `translateY(${translateYPic * 2}vh)`;

//     companyTitel.classList.remove("fade-in");
//     companyImage.classList.remove("fade-in");
//     companyNumber.classList.remove("fade-in");
//     companySvg.classList.remove("rotate-in");

//     companyTitel2.classList.remove("fade-in");
//     companyImage2.classList.remove("fade-in");
//     companyNumber2.classList.remove("fade-in");
//     companySvg2.classList.remove("rotate-in");

//     companyTitel3.classList.add("fade-in");
//     companyImage3.classList.add("fade-in");
//     companyNumber3.classList.add("fade-in");
//     companySvg3.classList.add("rotate-in");


//   }
// });
const mobileQuery = window.matchMedia('(max-width: 768px)');
const isMobile = () => mobileQuery.matches;

const items = [
  { li: li1, title: companyTitel,  img: companyImage,  num: companyNumber,  svg: companySvg  },
  { li: li2, title: companyTitel2, img: companyImage2, num: companyNumber2, svg: companySvg2 },
  { li: li3, title: companyTitel3, img: companyImage3, num: companyNumber3, svg: companySvg3 },
];

const textBox = document.querySelector('.company-purpose-text');
const pictureBox = document.querySelector('.company-purpose-picture');

// function setActive(index) {
//   items.forEach((it, i) => {
//     const on = i === index;
//     it.title.classList.toggle('fade-in', on);
//     it.img.classList.toggle('fade-in', on);
//     it.num.classList.toggle('fade-in', on);
//     it.svg.classList.toggle('rotate-in', on);
//   });
// }

function setActive(index) {
  items.forEach((it, i) => {
    const on = i === index;
    [
      [it.title, 'fade-in'],
      [it.img,   'fade-in'],
      [it.num,   'fade-in'],
      [it.svg,   'rotate-in'],
    ].forEach(([el, cls]) => el.classList.toggle(cls, on));
  });
}

function updateDesktop(progress) {
  items.forEach(it => (it.li.style.opacity = '0.3'));
  div3.style.transform = '';

  if (progress > 0.2 && progress < 0.4) {
    li1.style.opacity = '1';
    companyWrapper.style.transform = `translateY(${translateY}rem)`;
    setActive(0);
  } else if (progress > 0.4 && progress < 0.6) {
    li2.style.opacity = '1';
    companyWrapper.style.transform = `translateY(${translateY2}rem)`;
    setActive(1);
  } else if (progress >= 0.6) {
    li3.style.opacity = '1';
    companyWrapper.style.transform = `translateY(${translateY3}rem)`;
    div3.style.transform = `translateY(${translateYPic * 2}vh)`;
    setActive(2);
  }
}

// function updateMobile(progress) {
//   // progress 0.2 → 0.6 maps to card 0 → card 2, continuously
//   const t = Math.min(Math.max((progress - 0.2) / 0.4, 0), 1) * 2;
//   const width = textBox.clientWidth;

//   // RTL layout: cards go off to the left, so move the track to the right
//   companyWrapper.style.transform = `translateX(${t * width}px)`;

//   // images: same stacking logic as desktop, scaled to the 50vh picture box
//   const picH = pictureBox.clientHeight;
//   div3.style.transform = progress >= 0.6 ? `translateY(${-2 * picH}px)` : '';

//   setActive(Math.round(t));
// }

// function updateMobile(progress) {
//   // one card per scroll step, always snapped to the center
//   const index = progress < 0.4 ? 0 : progress < 0.6 ? 1 : 2;
//   const width = textBox.clientWidth;

//   // RTL layout: move the track to the right to bring the next card to the center
//   companyWrapper.style.transform = `translateX(${index * width}px)`;

//   const picH = pictureBox.clientHeight;
//   div3.style.transform = index === 2 ? `translateY(${-2 * picH}px)` : '';

//   setActive(index);
// }


let lastMobileIndex = -2;

// function updateMobile(progress) {
//   // -1 = section not pinned yet, nothing animated
//   const index =
//     progress < 0.2 ? -1 :
//     progress < 0.4 ? 0  :
//     progress < 0.6 ? 1  : 2;

//   // only do work when the active card actually changes
//   if (index === lastMobileIndex) return;
//   lastMobileIndex = index;

//   const slide = Math.max(index, 0);
//   const width = textBox.clientWidth;
//   companyWrapper.style.transform = `translateX(${slide * width}px)`;

//   const picH = pictureBox.clientHeight;
//   div3.style.transform = index === 2 ? `translateY(${-2 * picH}px)` : '';

//   setActive(index);
// }


const currentLanguage3 = document.documentElement.lang || "fa";

const isRTL = ["fa", "ar"].includes(currentLanguage3);


function updateMobile(progress) {

  const index =
    progress < 0.2 ? -1 :
    progress < 0.4 ? 0  :
    progress < 0.6 ? 1  : 2;

  // Only update when the active card changes
  if (index === lastMobileIndex) return;

  lastMobileIndex = index;

  const slide = Math.max(index, 0);
  const width = textBox.clientWidth;

  // RTL: move right
  // LTR: move left
  const direction = isRTL ? 1 : -1;

  companyWrapper.style.transform =
    `translateX(${direction * slide * width}px)`;

  const picH = pictureBox.clientHeight;

  div3.style.transform =
    index === 2 ? `translateY(${-2 * picH}px)` : "";

  setActive(index);
}


function onScroll() {
  progress = getSectionScrollProgress(section);
  isMobile() ? updateMobile(progress) : updateDesktop(progress);
}

window.addEventListener('scroll', onScroll, { passive: true });

// clean up inline styles when crossing the breakpoint
// mobileQuery.addEventListener('change', () => {
//   companyWrapper.style.transform = '';
//   div3.style.transform = '';
//   items.forEach(it => (it.li.style.opacity = ''));
//   onScroll();
// });
mobileQuery.addEventListener('change', () => {
  lastMobileIndex = -2;
  companyWrapper.style.transform = '';
  div3.style.transform = '';
  items.forEach(it => (it.li.style.opacity = ''));
  setActive(-1);
  onScroll();
});
onScroll();

const svg = `
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 10 10">
  <path d="M0 0L10 0 M0 0L0 10"
        stroke="white"
        stroke-dasharray="2 2"
        stroke-width="1"
        fill="none"/>
</svg>
`;

const encoded = `data:image/svg+xml;utf8,${encodeURIComponent(svg)}`;




gsap.fromTo(
  ".line",
  { backgroundPositionY: "1263.61px" },
  {
    backgroundPositionY: "2592.45px",
    ease: "none",
    duration: 2,
    scrollTrigger: {
      trigger: ".company-purpose-container",
      start: "top top",
      end: "bottom bottom",
      scrub: 1
    }
  }
);

gsap.fromTo(
  ".div-1-inner",
  {
    clipPath: "inset(100% 100% 100%)"
  },
  {
    clipPath: "inset(0% 0% 0%)",
    ease: "none",
    scrollTrigger: {
      trigger: ".company-purpose-container",
      start: "top top",
      end: "top -220%",
      scrub: 1,
    }
  }
);
