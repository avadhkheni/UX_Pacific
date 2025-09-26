// scroll bar
window.addEventListener('scroll', function () {
  const navbar = document.querySelector('.navbar');
  if (window.scrollY > 50) { // 50px scroll होने पर
    navbar.classList.add('scrolled');
  } else {
    navbar.classList.remove('scrolled');
  }
});

  


// const slides = document.querySelectorAll(".main-slide img");
//     const preview = document.getElementById("preview-img");
//     const nextBtn = document.querySelector(".next-btn");

//     let current = 0;

//     function showSlide(index) {
//       slides.forEach((img, i) => {
//         img.classList.remove("active");
//         if (i === index) img.classList.add("active");
//       });
//       // Preview Image (next wala dikhana hai)
//       let nextIndex = (index + 1) % slides.length;
//       preview.src = slides[nextIndex].src;
//     }

//     nextBtn.addEventListener("click", () => {
//       current = (current + 1) % slides.length;
//       showSlide(current);
//     });

//     showSlide(current);


// slider images start



// All slides data (images के साथ content भी)
const projectData = [
  {
    title: "Case Study of Survey Pacific",
    desc: "We revamped the website UI/UX through deep heuristic evaluation and competitive benchmarking. The result? A streamlined, user-friendly experience tailored for a global audience.",
    link: "#"
  },
  {
    title: "UX Audit of CEDAR Himalaya",
    desc: "Designing for Change! We audited their digital experience to align with their mission of sustainable mountain development. The recommendations improved content clarity, accessibility, and user trust across the platform.",
    link: "#"
  },
  {
    title: "UX Audit of Distinct Buzz",
    desc: "Audited for Impact! We conducted a full-scale UX audit to uncover usability gaps and friction in the user journey. Our insights led to smoother navigation, better mobile responsiveness, and higher engagement.",
    link: "#"
  }
];

const slides = document.querySelectorAll(".main-slide img");
const nextBtn = document.querySelector(".next-btn");
let currentIndex1 = 0;

// text elements
const titleEl = document.getElementById("project-title");
const descEl = document.getElementById("project-desc");
const linkEl = document.getElementById("project-link");
const previewImg = document.getElementById("preview-img");
const previewImg1 = document.getElementById("preview-img1");

function updateSlide(index) {
  // image active toggle
  slides.forEach((img, i) => {
    img.classList.toggle("active", i === index);
  });

  // content update
  titleEl.textContent = projectData[index].title;
  descEl.textContent = projectData[index].desc;
  if (linkEl) {
    linkEl.href = projectData[index].link;
  }

  // ✅ preview image update
  let nextIndex = (index + 1) % slides.length;
  previewImg.src = slides[nextIndex].src;

  nextIndex = (index + 2) % slides.length;
  previewImg1.src = slides[nextIndex].src;
  
}

nextBtn.addEventListener("click", () => {
  currentIndex1 = (currentIndex1 + 1) % slides.length;
  updateSlide(currentIndex1);
});

// initial load
updateSlide(currentIndex1);

// slider images end





const heading = document.getElementById("heading");

heading.addEventListener("mousemove", function (e) {
  const rect = heading.getBoundingClientRect();

  const trail = document.createElement("div");
  trail.classList.add("trail");

  // Position inside heading
  trail.style.left = (e.clientX - rect.left) + "px";
  trail.style.top = (e.clientY - rect.top) + "px";

  heading.appendChild(trail);

  setTimeout(() => {
    trail.remove();
  }, 600);
});

const menuToggle = document.querySelector('.menu-toggle');
const navLinks = document.querySelector('.nav-links');

if (menuToggle && navLinks) {
  menuToggle.addEventListener('click', () => {
    navLinks.classList.toggle('active');
  });
}



// footer images 
document.querySelectorAll(".images-row img").forEach(img => {
  img.addEventListener("click", function () {
  });
});

// logo change mobile and desktop screen 


document.addEventListener("DOMContentLoaded", function () {
      const mediaQuery = window.matchMedia("(max-width: 900px)");
      const img = document.getElementById("myImage");

      function checkScreenSize(e) {
        if (e.matches) {
          // Screen 900px ya usse kam
          img.src = "img/LOGO 3.png";
          img.style.width="50px"
        } else {
          // Screen 900px se badi
          img.src = "img/LOGO.png";
          img.style.width="200px";
        }
      }

      // Page load pe check karna
      checkScreenSize(mediaQuery);

      // Resize hone par check karna
      mediaQuery.addEventListener("change", checkScreenSize);
    });