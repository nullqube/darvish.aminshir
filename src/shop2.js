const currentLanguage2 = document.documentElement.lang || "fa";

// -----------------------------------------
// TRANSLATIONS
// -----------------------------------------

const productTranslations = {
  fa: {
    "شیر توپی": "شیر توپی",
    "گاز": "گاز",
    "اب": "اب",
    "با آبکاری": "با آبکاری",
    "بدون آبکاری": "بدون آبکاری",
    details: "مشاهده اطلاعات"
  },

  en: {
    "شیر توپی": "Ball Valve",
    "گاز": "Gas",
    "اب": "Water",
    "با آبکاری": "Plated",
    "بدون آبکاری": "Unplated",
    details: "View Details"
  },

  ar: {
    "شیر توپی": "صمام كروي",
    "گاز": "غاز",
    "اب": "ماء",
    "با آبکاری": "مطلي",
    "بدون آبکاری": "غير مطلي",
    details: "عرض التفاصيل"
  }
};

const productText =
  productTranslations[currentLanguage2] || productTranslations.fa;



const products = [
  { id: 1,
    title: "شیر توپی",
    showedSize:'1"',
    size: "1inch",
    type: "گاز",
    features: ["گاز", "بدون آبکاری"],
    image: "/images/1-inch.jpg"
  },
  { id: 2,
    
    title: "شیر توپی",
    showedSize:'1"',
    size: "1inch",
    type: "گاز",
    features: ["گاز", "با آبکاری"],
    image: "/images/1-inch-abkari.jpg"
  },
  
  { id: 3,
    title: "شیر توپی",
    showedSize:'1" R E',
    name: "1'' R E",
    size: "1inch",
    type: "گاز",
    features: ["گاز", "بدون آبکاری"],
    image: "/images/1-inch-RE.jpg"
  },
   { id: 4,
    title: "شیر توپی",
    name: '1" R E',
    showedSize:'1" R E',
    size: "1inch",
    type: "گاز",
    features: ["گاز", "با آبکاری"],
    image: "/images/1-inch-RE-abkari.jpg"
  },
   { id: 5,
    title: "شیر توپی",
    name: '1" F',
    showedSize:'1" F',
    size: "1inch",
    type: "گاز",
    features: ["گاز", "بدون آبکاری"],
    image: "/images/1-inch-f.jpg"
  },
  { id: 6,
    title: "شیر توپی",
    name: '1" R L',
    showedSize:'1" R L',
    size: "1inch",
    type: "گاز",
    features: ["گاز", "بدون آبکاری"],
    image: "/images/1-inch-RL.jpg"
  },
   { id: 7, 
    title: "شیر توپی",
    name: '1" R L',
    showedSize:'1" R L',
    size: "1inch",
    type: "گاز",
     features: ["گاز", "با آبکاری"],
    image: "/images/i-inch-RL-abkari.jpg"
  },
  { id: 8,
      title: "شیر توپی",
    name: "1''",
     showedSize:'1"',
    size: "1inch",
    type: "گاز",
    features: ["گاز", "بدون آبکاری"],
    image: "/images/1-inch (2).jpg"
  },
   { id: 9,
      title: "شیر توپی",
    name: "1''",
    showedSize:'1"',
    size: "1inch",
    type: "گاز",
    features: ["گاز", "با آبکاری"],
    image: "/images/1-inch-abkari (2).jpg"
  },
   { id: 10,
     title: "شیر توپی",
    name: "1''",
    showedSize:'1"',
    size: "1inch",
    type: "گاز",
    features: ["گاز", "بدون آبکاری"],
    image: "/images/1-inch (3).jpg"
  },
  { id: 11,
     title: "شیر توپی",
    name: "1/2'' ",
     showedSize:'½"',
    size: "1/2inch",
    type: "گاز",
    features: ["گاز", "بدون آبکاری"],
    image: "/images/1.2-inch.jpg"
  },
   { id: 12,
     title: "شیر توپی",
    name: "1/2''",
    showedSize:'½"',
    size: "1/2inch",
    type: "گاز",
    features: ["گاز", "با آبکاری"],
    image: "/images/1.2-inch-abkari.jpg"
  },
   { id: 13,
    title: "شیر توپی",
    name: "1/2'' F",
    showedSize:'½"F',
    size: "1/2inch",
    type: "گاز",
    features: ["گاز", "بدون آبکاری"],
    image: "/images/1.2-inch-f.jpg"
  },
    { id: 14,
   title: "شیر توپی",
    name: "1/2'' ",
    showedSize:'½"',
    size: "1/2inch",
    type: "گاز",
    features: ["گاز", "بدون آبکاری"],
    image: "/images/1.2-inch (2).jpg"
  },
    { id: 15,
    title: "شیر توپی",
    name: "1/2'' ",
     showedSize:'½"',
    size: "1/2inch",
    type: "گاز",
    features: ["گاز", "با آبکاری"],
    image: "/images/1.2-inch-abkari (2).jpg"
  },
    { id: 16,
    title: "شیر توپی",
    name: "1/2'' ",
    showedSize:'½"',
    size: "1/2inch",
    type: "گاز",
    features: ["گاز", "بدون آبکاری"],
    image: "/images/1.2-inch (3).jpg"
  },
  {  id: 17,
    title: "شیر توپی",
    name: "2 '' ",
    showedSize:'2"',
    size: "2inch",
    type: "گاز",
    features: ["گاز", "بدون آبکاری"],
    image: "/images/2-inch.jpg"
  }, 
  {  id: 18,
    title: "شیر توپی",
    name: "2'' ",
    showedSize:'2"',
    size: "2inch",
    type: "گاز",
     features: ["گاز", "با آبکاری"],
    image: "/images/2-inch-abkari.jpg"
  }, 
  { id: 19,
     title: "شیر توپی",
    name: "3/4'' F",
     showedSize:'¾"F',
    size: "3/4inch",
    type: "گاز",
    features: ["گاز", "بدون آبکاری"],
    image: "/images/3.4-inch.jpg"
  },
   { id: 20,
     title: "شیر توپی",
    name: "3/4'' F",
     showedSize:'¾"F',
    size: "3/4inch",
    type: "گاز",
    features: ["گاز", "با آبکاری"],
    image: "/images/3.4-inch-abkari.jpg"
  },
   { id: 21,
    title: "شیر توپی",
    name: "3/4'' F",
     showedSize:'¾"F',
    size: "3/4inch",
    type: "گاز",
    features: ["گاز", "بدون آبکاری"],
    image: "/images/3.4-inch-f.jpg"
  },
   { id: 22,
     title: "شیر توپی",
    name: "3/4'' F",
      showedSize:'¾"F',
    size: "3/4inch",
    type: "گاز",
    features: ["گاز", "بدون آبکاری"],
    image: "/images/3.4-inch (2).jpg"
  },
   { id: 23,
    title: "شیر توپی",
    name: "3/4'' F",
      showedSize:'¾"F',
    size: "3/4inch",
    type: "گاز",
    features: ["گاز", "با آبکاری"],
    image: "/images/3.4-inch-abkari (2).jpg"
  },
  { id: 24,
     title: "شیر توپی",
    name: "3/4 '' F",
    size: "3/4inch",
     showedSize:'¾"F',
    type: "گاز",
    features: ["گاز", "بدون آبکاری"],
    image: "/images/3.4-inch (3).jpg"
  },
  
  { id: 25,
     title: "شیر توپی",
    name: "3/8'' F",
    showedSize:'⅜"F',
    size: "3/8inch",
    type: "گاز",
    features: ["گاز", "بدون آبکاری"],
    image: "/images/3.8-inch-f.jpg"
  },
   { id: 26,
    title: "شیر توپی",
    name: "3/8'' F",
     showedSize:'⅜"F',
    size: "3/8inch",
    type: "گاز",
    features: ["گاز", "با آبکاری"],
    image: "/images/3.8-inch-f-abkari.jpg"
  },
    { id: 27,
    title: "شیر توپی",
    name: "3/8'' F",
    showedSize:'⅜"F',
    size: "3/8inch",
    type: "گاز",
    features: ["گاز", "بدون آبکاری"],
    image: "/images/3.8-inch (3).jpg"
  },
   { id: 28,
    title: "شیر توپی",
    name: "3/8'' F",
     showedSize:'⅜"F',
    size: "3/8inch",
    type: "گاز",
    features: ["گاز", "با آبکاری"],
    image: "/images/3.8-inch-abkari (2).jpg"
  },
  { id: 29,
    title: "شیر توپی",
    name: "3/8'' F",
    showedSize:'⅜"F',
    size: "3/8inch",
    type: "گاز",
    features: ["گاز", "بدون آبکاری"],
    image: "/images/3.8-inch (4).jpg"
  },
  { id: 30,
    title: "شیر توپی",
    name: "1 1/2'' ",
    showedSize:'1½"',
    size: "1 1/2inch",
    type: "گاز",
    features: ["گاز", "بدون آبکاری"],
    image: "/images/1-1.2-inch.jpg"
  },
   { id: 31,
    title: "شیر توپی",
    name: "1 1/2'' ",
    showedSize:'1½"',
    size: "1 1/2inch",
    type: "گاز",
     features: ["گاز", "با آبکاری"],
    image: "/images/1-1.2-inch-abkari.jpg"
  },
   { id: 32,
    title: "شیر توپی",
    name: "1 1/2 '' R L",
    showedSize:'1½"RL',
    size: "1 1/2inch",
    type: "گاز",
    features: ["گاز", "بدون آبکاری"],
    image: "/images/1-1.2-inch-RL.jpg"
  },
   { id: 33,
     title: "شیر توپی",
    name: "1 1/2 '' R L",
    showedSize:'1½"RL',
    size: "1 1/2inch",
    type: "گاز",
    features: ["گاز", "با آبکاری"],
    image: "/images/1-1.2-inc-RL-abkari.jpg"
  },
   { id: 34,
     title: "شیر توپی",
    name: "1 1/2'' ",
     showedSize:'1½"',
    size: "1 1/2inch",
    type: "گاز",
    features: ["گاز", "بدون آبکاری"],
    image: "/images/1-1.2-inch (2).jpg"
  },
   { id: 35,
    title: "شیر توپی",
    name: "1 1/2'' ",
    showedSize:'1½"',
    size: "1 1/2inch",
    type: "گاز",
    features: ["گاز", "با آبکاری"],
    image: "/images/1-1.2-inch-abkari (2).jpg"
  },
  { id: 36,
    title: "شیر توپی",
    name: "1 1/4 ''",
    showedSize:'1¼"',
    size: "1 1/4inch",
    type: "گاز",
    features: ["گاز", "بدون آبکاری"],
    image: "/images/1-1.4-inch.jpg"
  },
  { id: 37,
    title: "شیر توپی",
    name: "1 1/4 '' ",
    showedSize:'1¼"',
    size: "1 1/4inch",
    type: "گاز",
    features: ["گاز", "با آبکاری"],
    image: "/images/1-1.4-inch-abkari.jpg"
  },
   { id: 38,
     title: "شیر توپی",
    name: "1 1/4'' ",
     showedSize:'1¼"',
    size: "1 1/4inch",
    type: "گاز",
    features: ["گاز", "بدون آبکاری"],
    image: "/images/1-1.4-inch (2).jpg"
  },
  { id: 39,
     title: "شیر توپی",
    name: "1 1/4'' ",
    showedSize:'1¼"',
    size: "1 1/4inch",
    type: "گاز",
    features: ["گاز", "با آبکاری"],
    image: "/images/1-1.4-inch-abkari (2).jpg"
  },

   { id: 40,
     title: "شیر توپی",
    name: "2 1/2'' ",
    showedSize:'2½"',
    size: "2 1/2inch",
    type: "گاز",
    features: ["گاز", "بدون آبکاری"],
    image: "/images/2-1.2-inch.jpg"
  },
   { id: 41,
     title: "شیر توپی",
    name: "2 1/2'' ",
    showedSize:'2½"',
    size: "2 1/2inch",
    type: "گاز",
    features: ["گاز", "با آبکاری"],
    image: "/images/2-1.2-inch-abkari.jpg"
  },
  { id: 42,
     title: "شیر توپی",
    name: "3 '' F",
    showedSize:'3"F',
    size: "3 inch",
    type: "گاز",
    features: ["گاز", "بدون آبکاری"],
    image: "/images/3-inch.png"
  },
  { id: 43,
    title: "شیر توپی",
    name: "3 '' F",
    showedSize:'3"F',
    size: "3 inch",
    type: "گاز",
    features: ["گاز", "با آبکاری"],
    image: "/images/3-inch-abkari.png"
  },
  { id: 44,
    title: "شیر توپی",
    name: "3/8'' F",
    showedSize:'⅜"F',
    size: "3/8inch",
    type: "اب",
    features: ["اب", "بدون آبکاری"],
    image: "/images/3.8-inch-w.jpg"
  },
  { id: 45,
     title: "شیر توپی",
    name: "1/2 '' FWT",
    showedSize:'½"FWT',
    size: "1/2inch",
    type: "اب",
     features: ["اب", "بدون آبکاری"],
    image: "/images/1.2-inch-wt.jpg"
  },
   { id: 46,
     title: "شیر توپی",
    name: "1/2 '' FWT",
     showedSize:'½"FWT',
    size: "1/2inch",
    type: "اب",
    features: ["اب", "با آبکاری"],
    image: "/images/1.2-inch-wt-abkari.jpg"
  },
  { id: 47,
    title: "شیر توپی",
    name: "1/2 '' FWT2",
     showedSize:'½"FWT2',
    size: "1/2inch",
    type: "اب",
     features: ["اب", "بدون آبکاری"],
    image: "/images/1.2-inch-WT2.jpg"
  },
  { id: 48,
     title: "شیر توپی",
    name: "1/2 '' FWT2",
     showedSize:'½"FWT2',
    size: "1/2inch",
    type: "اب",
     features: ["اب", "با آبکاری"],
    image: "/images/1.2-inch-WT2-abkari.jpg"
  },
  { id: 49,
    title: "شیر توپی",
    name: "1/2'' R",
     showedSize:'½"R',
    size: "1/2inch",
    type: "اب",
    features: ["اب", "با آبکاری"],
    image: "/images/1.2-inch-w (2).jpg"
  },
   { id: 50,
     title: "شیر توپی",
    name: "1/2'' FW",
     showedSize:'½"FW',
    size: "1/2inch",
    type: "اب",
    features: ["اب", "با آبکاری"],
    image: "/images/1.2-inch-f (2).jpg"
  },
  
   { id: 51,
     title: "شیر توپی",
    name: "1/2'' FW",
      showedSize:'½"FW',
    size: "1/2inch",
    type: "اب",
    features: ["اب", "با آبکاری"],
    image: "/images/1.2-FW-abkari.jpg"
  },
  { id: 52,
     title: "شیر توپی",
    name: "1/2'' FWT2",
    showedSize:'½"FWT2',
    size: "1/2inch",
    type: "اب",
     features: ["اب", "بدون آبکاری"],
    image: "/images/1.2-fw-t2.jpg"
  },
  { id: 53,
    title: "شیر توپی",
    name: "1/2'' FWT2",
     showedSize:'½"FWT2',
    size: "1/2inch",
    type: "اب",
    features: ["اب", "با آبکاری"],
    image: "/images/1.2-inch-fw-t2-abkari.jpg"
  },
   { id: 54,
     title: "شیر توپی",
    name: "1/2'' FWTL",
     showedSize:'½"FWT2',
    size: "1/2inch",
    type: "اب",
     features: ["اب", "بدون آبکاری"],
    image: "images/1.2-fw-tl.jpg"
  },
   { id: 55,
     title: "شیر توپی",
    name: "1/2'' FWTL",
    showedSize:'½"FWT2',
    size: "1/2inch",
    type: "اب",
    features: ["اب", "با آبکاری"],
    image: "/images/1.2-fw-tl-abkari.jpg"
  },
    { id: 56,
       title: "شیر توپی",
    name: "1/2 '' R",
    showedSize:'½"R',
    size: "1/2inch",
    type: "اب",
    features: ["اب", "با آبکاری"],
    image: "/images/1.2-inch-w-abkari.jpg"
  },
  { id: 57,
      title: "شیر توپی",
    name: "1/2 ''R",
    size: "1/2inch",
     showedSize:'½"R',
    type: "اب",
    features: ["اب", "بدون آبکاری"],
    image: "/images/1.2-inch-w.jpg"
  },
   { id: 58,
    title: "شیر توپی",
    name: "3/4 '' F",
     showedSize:'¾"F',
    size: "3/4inch",
    type: "اب",
    features: ["اب", "بدون آبکاری"],
    image: "/images/3.4-inch-w.jpg"
  },
   { id: 59,
     title: "شیر توپی",
    name: "3/4 '' F",
    showedSize:'¾"F',
    size: "3/4inch",
    type: "اب",
     features: ["اب", "با آبکاری"],
    image: "/images/3.4-inch-w-abkari.jpg"
  },
   { id: 60,
     title: "شیر توپی",
    name: "3/4 '' F",
     showedSize:'¾"F',
    size: "3/4inch",
    type: "اب",
    features: ["اب", "بدون آبکاری"],
    image: "/images/3.4-inch-w (2).jpg"
  },
  { id: 61,
     title: "شیر توپی",
    name: "3/4 '' F",
     showedSize:'¾"F',
    size: "3/4inch",
    type: "اب",
     features: ["اب", "با آبکاری"],
    image: "/images/3.4-inch-w-abkari (2).jpg"
  },
  { id: 62,
     title: "شیر توپی",
    name: "3/4 '' R",
     showedSize:'¾"R',
    size: "3/4inch",
    type: "اب",
    features: ["اب", "بدون آبکاری"],
    image: "/images/3.4-inch-w (3).jpg"
  },
  {
    id:63,
     title: "شیر توپی",
    name: "1 '' ",
    showedSize:'1"',
    size: "1inch",
    type: "اب",
    features: ["اب", "با آبکاری"],
    image: "/images/1-inch-w (2).jpg"
  },
   {
    id:64,
    title: "شیر توپی",
    name: "1 '' RE",
      showedSize:'1"RE',
    size: "1inch",
    type: "اب",
    features: ["اب", "با آبکاری"],
    image: "/images/1-inch-w-RE.jpg"
  },
   {
    id:65,
     title: "شیر توپی",
    name: "1 '' LE",
    showedSize:'1"LE',
    size: "1inch",
    type: "اب",
    features: ["اب", "با آبکاری"],
    image: "/images/1-inch-w-2.jpg"
  },
 { id: 66,
   title: "شیر توپی",
    name: "1 1/4 ''",
    showedSize:'1¼"',
    size: "1 1/4inch",
    type: "اب",
    features: ["اب", "با آبکاری"],
    image: "/images/1-1.4-inch-w-abkari.jpg"
  },
  { id: 67,
    title: "شیر توپی",
    name: "1 1/4 ''",
    showedSize:'1¼"',
    size: "1 1/4inch",
    type: "اب",
    features: ["اب", "بدون آبکاری"],
    image: "/images/1-1.4-inch-w.jpg"
  },
   { id: 68,
     title: "شیر توپی",
    name: "1 1/2 ''",
     showedSize:'1½"',
    size: "1 1/2inch",
    type: "اب",
    features: ["اب", "با آبکاری"],
    image: "/images/1-1.2-inch-w-abkari.jpg"
  },
   { id: 69,
    title: "شیر توپی",
    name: "1 1/2 ''",
      showedSize:'1½"',
    size: "1 1/2inch",
    type: "اب",
    features: ["اب", "بدون آبکاری"],
    image: "/images/1-1.2-inch-w.jpg"
  },
  { id: 70,
     title: "شیر توپی",
    name: "2 ''",
     showedSize:'2"',
    size: "2inch",
    type: "اب",
    features: ["اب", "با آبکاری"],
    image: "/images/2-inch-w.jpg"
  },

  { id: 71,
    title: "شیر توپی",
    name: "2 1/2'' ",
     showedSize:'2½"',
    size: "2 1/2inch",
    type: "اب",
    features: ["اب", "با آبکاری"],
    image: "/images/2-1.2-inch-w.jpg"
  },
   { id: 72,
    title: "شیر توپی",
    name: "3'' ",
     showedSize:'3"',
    size: "3 inch",
    type: "اب",
    features: ["اب", "با آبکاری"],
    image: "/images/3-inch-w.png"
  },
  
];











// document.querySelectorAll(".switcher").forEach(switcher => {

//   const circle = switcher.querySelector(".circle");
//   const buttons = switcher.querySelectorAll(".item");


//   function moveCircle(button) {

//     circle.style.width = button.offsetWidth + "px";

//     circle.style.transform =
//       `translateX(${button.offsetLeft - 6}px)`;

//   }


//   buttons.forEach(button => {

//     button.addEventListener("click", () => {

//       buttons.forEach(btn =>
//         btn.classList.remove("active")
//       );

//       button.classList.add("active");

//       moveCircle(button);

//     });

//   });


//   // initial position for each container

//   moveCircle(
//     switcher.querySelector(".active")
//   );

// });

document.querySelectorAll(".switcher").forEach(switcher => {

  const tabs = switcher.querySelector(".tabs");
  const circle = switcher.querySelector(".circle");
  const items = switcher.querySelectorAll(".item");

  const left = switcher.querySelector(".left");
  const right = switcher.querySelector(".right");


  let current = 0;


//   function moveCircle(item){

//     circle.style.width =
//       item.offsetWidth + "px";

//     circle.style.transform =
//       `translateX(${item.offsetLeft - 6}px)`;

//   }

function moveCircle(item){

  circle.style.width = item.offsetWidth + "px";
  circle.style.height = item.offsetHeight + "px";


  circle.style.transform =
    `translate(${item.offsetLeft - 6}px, ${item.offsetTop - 6}px)`;

}


//   function activate(index){

//     current = index;

//     items.forEach(item =>
//       item.classList.remove("active")
//     );

//     items[current].classList.add("active");

//     moveCircle(items[current]);
    

//   }

function activate(index){

  current = index;

  items.forEach(item =>
    item.classList.remove("active")
  );

  const activeItem = items[current];

  activeItem.classList.add("active");


  moveCircle(activeItem);


  // center selected item
//   activeItem.scrollIntoView({
//     behavior: "smooth",
//     block: "nearest",
//     inline: "center"
//   });

}

const itemsBox = switcher.querySelector(".items");
// function activate(index){

//   current = index;

//   items.forEach(item =>
//     item.classList.remove("active")
//   );


//   const activeItem = items[current];

//   activeItem.classList.add("active");


//   moveCircle(activeItem);


//   // center only inside the tabs container
//   const containerCenter = itemsBox.offsetWidth / 2;

//   const itemCenter =
//     activeItem.offsetLeft + activeItem.offsetWidth / 2;


//   itemsBox.scrollTo({

//     left: itemCenter - containerCenter,

//     behavior:"smooth"

//   });

// }
// function activate(index){

//   current = index;

//   items.forEach(item =>
//     item.classList.remove("active")
//   );


//   const activeItem = items[current];

//   activeItem.classList.add("active");


//   moveCircle(activeItem);


//   const container = activeItem.parentElement;


//   const scrollPosition =
//     activeItem.offsetLeft -
//     (container.clientWidth / 2) +
//     (activeItem.offsetWidth / 2);


//   container.scrollTo({
//     left: scrollPosition,
//     behavior: "smooth"
//   });

// }

  items.forEach((item,index)=>{

    item.addEventListener("click",()=>{

      activate(index);

    });

  });


 left.addEventListener("click",()=>{

  current--;

  if(current < 0){
    current = items.length - 1;
  }

  items[current].click();

});


right.addEventListener("click",()=>{

  current++;

  if(current >= items.length){
    current = 0;
  }

  items[current].click();

});


  moveCircle(items[0]);

});

// const arrows = document.querySelectorAll(".arrow");


// arrows.forEach(arrow => {

//   arrow.addEventListener("click",()=>{

//     const tabs =
//     arrow.parentElement.querySelector(".tabs");


//     if(arrow.classList.contains("right")){

//       tabs.scrollBy({
//         left:120,
//         behavior:"smooth"
//       });

//     } else {

//       tabs.scrollBy({
//         left:-120,
//         behavior:"smooth"
//       });

//     }

//   });

// });









const productContainer = document.getElementById("productContainer");

const showMoreBtn = document.getElementById("showMoreBtn");

// Number of products displayed initially
const productsPerLoad = 9;

// Current number of visible products
let visibleProductsCount = productsPerLoad;

let selectedSize = "3/8inch";
let selectedType = "گاز";





// function renderProducts() {
//     productContainer.innerHTML = "";

//     // Sort products: matching type and size first
//     const sortedProducts = [...products].sort((a, b) => {

//         const aMatchesType = a.type === selectedType;
//         const bMatchesType = b.type === selectedType;

//         const aMatchesSize = a.size === selectedSize;
//         const bMatchesSize = b.size === selectedSize;

//         const aScore =
//             (aMatchesType ? 2 : 0) +
//             (aMatchesSize ? 1 : 0);

//         const bScore =
//             (bMatchesType ? 2 : 0) +
//             (bMatchesSize ? 1 : 0);

//         return bScore - aScore;
//     });

//     sortedProducts.forEach(product => {

//         const matchesType = product.type === selectedType;
//         const matchesSize = product.size === selectedSize;

//         const isMatch = matchesType && matchesSize;

//         productContainer.innerHTML += `
        
        
//     <article class="logo-card" ${isMatch ? 'is-match' : 'is-dimmed'}  data-id="${product.id}">
//       <div class="logo-card-inner-container">

//         <div class="product-image-card-wrapper">
//           <img src="${product.image}" alt="${product.title}">
//         </div>

//         <div class="product-info-wrapper">
//           <div>
//             <div class="product-info">
//               <span class="accent-line"></span>

//               <div class="product-text">
//                 <h2>${product.title}</h2>
//                 <p>${product.showedSize}</p>
//               </div>
//             </div>

//             <div class="product-features">

//               <div class="feature-badge">
//                 <svg viewBox="0 0 24 24" fill="currentColor">
//                   <path d="M12 2C10 7 5 10 7 16c-2-1-3-3-3-5-4 6 0 12 7 12s11-6 7-12c0 3-2 4-3 5 2-6-1-10-3-14z"/>
//                 </svg>
//                 <span>${product.features[0]}</span>
//               </div>

//               <span class="feature-divider"></span>

//               <div class="feature-badge">
//                 <svg viewBox="0 0 24 24" fill="none"
//                      stroke="currentColor" stroke-width="2">
//                   <path d="M12 2 2 7l10 5 10-5-10-5Z"/>
//                   <path d="m2 12 10 5 10-5"/>
//                   <path d="m2 17 10 5 10-5"/>
//                 </svg>
//                 <span>${product.features[1]}</span>
//               </div>

//             </div>
//           </div>

//           <a  class="product-show-more-btn">
//             مشاهده اطلاعات
//           </a>

//         </div>
//       </div>
//     </article>
//         `;
//     });

//     // Card click events
//     document.querySelectorAll(".logo-card").forEach(card => {

//         card.addEventListener("click", () => {

//             const id = card.dataset.id;

//             window.location.href = `product.html?id=${id}`;

//         });

//     });
// }


function renderProducts() {

  // productContainer.innerHTML = "";

  // const sortedProducts = [...products].sort((a, b) => {

  //   const aScore =
  //     (a.type === selectedType ? 2 : 0) +
  //     (a.size === selectedSize ? 1 : 0);

  //   const bScore =
  //     (b.type === selectedType ? 2 : 0) +
  //     (b.size === selectedSize ? 1 : 0);

  //   return bScore - aScore;

  // });

    productContainer.innerHTML = "";

  const sortedProducts = [...products].sort((a, b) => {

    const aScore =
      (a.type === selectedType ? 2 : 0) +
      (selectedSize === "all" || a.size === selectedSize ? 1 : 0);

    const bScore =
      (b.type === selectedType ? 2 : 0) +
      (selectedSize === "all" || b.size === selectedSize ? 1 : 0);

    return bScore - aScore;

  });

  sortedProducts.slice(0, visibleProductsCount).forEach(product => {

    const matchesType = product.type === selectedType;
    // const matchesSize = product.size === selectedSize;
     const matchesSize =
      selectedSize === "all" || product.size === selectedSize;

    const isMatch = matchesType && matchesSize;

    // TRANSLATIONS
    const title =
      productText[product.title] || product.title;

    const feature1 =
      productText[product.features[0]] || product.features[0];

    const feature2 =
      productText[product.features[1]] || product.features[1];

    productContainer.innerHTML += `

      <article
        class="logo-card ${isMatch ? 'is-match' : 'is-dimmed'}"
        data-id="${product.id}"
      >

        <div class="logo-card-inner-container">

          <div class="product-image-card-wrapper">

            <img
              src="${product.image}"
              alt="${title}"
              loading="lazy"
            >

          </div>

          <div class="product-info-wrapper">

            <div>

              <div class="product-info">

                <span class="accent-line"></span>

                <div class="product-text">

                  <h2>${title}</h2>

                  <p>${product.showedSize}</p>

                </div>

              </div>

              <div class="product-features">

                <div class="feature-badge">

                  <svg viewBox="0 0 24 24" fill="currentColor">
                    <path d="M12 2C10 7 5 10 7 16c-2-1-3-3-3-5-4 6 0 12 7 12s11-6 7-12c0 3-2 4-3 5-2-6-1-10-3-14z"/>
                  </svg>

                  <span>${feature1}</span>

                </div>

                <span class="feature-divider"></span>

                <div class="feature-badge">

                  <svg viewBox="0 0 24 24" fill="none"
                    stroke="currentColor"
                    stroke-width="2">

                    <path d="M12 2 2 7l10 5 10-5-10-5Z"/>
                    <path d="m2 12 10 5 10-5"/>
                    <path d="m2 17 10 5 10-5"/>

                  </svg>

                  <span>${feature2}</span>

                </div>

              </div>

            </div>

            <a
              href="/${currentLanguage2}/product.html?id=${product.id}"
              class="product-show-more-btn"
            >
              ${productText.details}
            </a>

          </div>

        </div>

      </article>

    `;

  });

  // Show or hide the Show More button
if (showMoreBtn) {

    const hasMoreProducts =
        sortedProducts.length > visibleProductsCount;

    showMoreBtn.style.display =
        hasMoreProducts ? "inline-flex" : "none";

}

}

// ----- show or hide product more btn ----

showMoreBtn.addEventListener("click", () => {

    visibleProductsCount += productsPerLoad;

    renderProducts();

});



// document.querySelectorAll("[data-size]")
// .forEach(button => {

//     button.addEventListener("click",()=>{

//         document
//         .querySelectorAll("[data-size]")
//         .forEach(btn=>btn.classList.remove("active"));


//         button.classList.add("active");


//         selectedSize = button.dataset.size;


//         renderProducts();

//     });

// });

document.querySelectorAll("[data-size]")
.forEach(button => {

  button.addEventListener("click", () => {

    document.querySelectorAll("[data-size]")
      .forEach(btn => btn.classList.remove("active"));

    button.classList.add("active");

    selectedSize = button.dataset.size;

    visibleProductsCount = productsPerLoad;

    renderProducts();

  });

});





document.querySelectorAll("[data-type]")
.forEach(button => {

    button.addEventListener("click",()=>{


        document
        .querySelectorAll("[data-type]")
        .forEach(btn=>btn.classList.remove("active"));


        button.classList.add("active");


        selectedType = button.dataset.type;
        
        visibleProductsCount = productsPerLoad;

        updateSizes();

        renderProducts();

    });

});

// function updateSizes(){

//     const sizeButtons =
//     document.querySelectorAll(".size-item");


//     sizeButtons.forEach(button=>{

//         const size = button.dataset.size;


//         const exists = products.some(product => {

//             return (
//                 product.type === selectedType &&
//                 product.size === size
//             );

//         });


//         if(exists){

//             button.style.display = "block";

//         }else{

//             button.style.display = "none";

//         }


//     });


//     // select first available size

//     const firstVisible =
//     [...sizeButtons]
//     .find(button => button.style.display !== "none");


//     if(firstVisible){

//         sizeButtons.forEach(btn =>
//             btn.classList.remove("active")
//         );


//         // firstVisible.classList.add("active");

//         // selectedSize = firstVisible.dataset.size;
//         const visibleButtons = [...sizeButtons].filter(
//   btn => btn.style.display !== "none"
// );

// const firstIndex = sizeButtons
//   ? [...sizeButtons].indexOf(firstVisible)
//   : 0;

// // reset switcher circle
// const sizeSwitcher = firstVisible.closest(".switcher");

// if (sizeSwitcher && sizeSwitcher.activate) {
//   sizeSwitcher.activate(firstIndex);
// }

// selectedSize = firstVisible.dataset.size;

//     }

// }


function updateSizes() {

    const sizeButtons = document.querySelectorAll(".size-item");

    // Show or hide sizes based on selected product type
    sizeButtons.forEach(button => {

        const size = button.dataset.size;

        const exists = products.some(product =>
            product.type === selectedType &&
            product.size === size
        );

        button.style.display = exists ? "block" : "none";

    });

    // Keep All Products visible
    const allButton = document.querySelector('[data-size="all"]');

    if (allButton) {
        allButton.style.display = "block";
    }

    // Select All Products by default
    if (allButton) {

        document.querySelectorAll("[data-size]")
            .forEach(btn => btn.classList.remove("active"));

        allButton.classList.add("active");

        // Update the switcher circle position
        const sizeSwitcher = allButton.closest(".switcher");

        if (sizeSwitcher && sizeSwitcher.activate) {
            sizeSwitcher.activate(0);
        }

        selectedSize = "all";
    }

    renderProducts();
}


// first load
renderProducts();
updateSizes();





const filterToggle = document.getElementById("filterToggle");
const productFilter = document.querySelector(".product-filter");

filterToggle.addEventListener("click", () => {

    const isOpen = productFilter.classList.toggle("visible");

    productFilter.classList.toggle("hide", !isOpen);

    filterToggle.classList.toggle("active", isOpen);

    filterToggle.setAttribute("aria-expanded", isOpen);

});



















