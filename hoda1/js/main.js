// ظهور تدريجي عند التمرير (fade-up + خط العنوان الذهبي)
const observer = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("visible");
        observer.unobserve(entry.target);
      }
    });
  },
  { threshold: 0.15 }
);

document.querySelectorAll(".fade-up, .section-title").forEach((el) => observer.observe(el));

// الناف بار يتفاعل مع التمرير
const navbar = document.querySelector(".navbar");
window.addEventListener("scroll", () => {
  if (navbar) navbar.classList.toggle("scrolled", window.scrollY > 20);
});

// تأثير Tilt على صورة الهيرو مع حركة الماوس
const heroWrap = document.querySelector(".hero-image-wrap");
if (heroWrap && window.matchMedia("(pointer: fine)").matches) {
  heroWrap.addEventListener("mousemove", (e) => {
    const rect = heroWrap.getBoundingClientRect();
    const x = (e.clientX - rect.left) / rect.width - 0.5;
    const y = (e.clientY - rect.top) / rect.height - 0.5;
    heroWrap.style.transform = `rotateY(${x * 10}deg) rotateX(${-y * 10}deg)`;
  });
  heroWrap.addEventListener("mouseleave", () => {
    heroWrap.style.transform = "rotateY(0deg) rotateX(0deg)";
  });
}
// شريط تقدم السكرول
const progressBar = document.getElementById("scroll-progress");
window.addEventListener("scroll", () => {
  const scrollTop = window.scrollY;
  const docHeight = document.documentElement.scrollHeight - window.innerHeight;
  const percent = docHeight > 0 ? scrollTop / docHeight : 0;
  if (progressBar) progressBar.style.transform = `scaleX(${percent})`;
});
// قائمة الهمبرغر للموبايل
const hamburgerBtn = document.getElementById("hamburger-btn");
const navLinks = document.getElementById("nav-links");
if (hamburgerBtn && navLinks) {
  hamburgerBtn.addEventListener("click", () => {
    hamburgerBtn.classList.toggle("open");
    navLinks.classList.toggle("open");
  });
  navLinks.querySelectorAll("a").forEach((link) => {
    link.addEventListener("click", () => {
      hamburgerBtn.classList.remove("open");
      navLinks.classList.remove("open");
    });
  });
}