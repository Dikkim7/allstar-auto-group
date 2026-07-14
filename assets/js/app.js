const BUSINESS = {
  name: "All Star Auto Group LLC",
  phone: "330-423-5090",
  phoneHref: "+13304235090",
  email: "allstarautoohio@gmail.com",
  address: "8962 Youngstown Pittsburgh Rd, Poland, OH 44514",
};
function headerHTML() {
  return `<header class="site-header"><div class="container nav-wrap"><a class="brand" href="index.html"><img src="assets/images/logo.png" alt="All Star Auto Group"></a><div class="social-nav"><a href="https://www.facebook.com/allstarautoohio" target="_blank" rel="noopener" aria-label="Facebook"><i class="fa-brands fa-facebook-f"></i></a><a href="https://www.instagram.com/all_star_auto_ohio/" target="_blank" rel="noopener" aria-label="Instagram"><i class="fa-brands fa-instagram"></i></a><a href="https://www.tiktok.com/@eddiewhitfield?lang=en" target="_blank" rel="noopener" aria-label="TikTok"><i class="fa-brands fa-tiktok"></i></a></div><nav class="main-nav" id="mainNav"><a href="index.html">Home</a><a href="inventory.html">Inventory</a><a href="finance.html">Finance</a><a href="trade.html">Trade-In</a><a href="reviews.html">Reviews</a><a href="contact.html">Contact</a><div class="dropdown" id="storeDrop"><button class="drop-trigger" id="dropTrigger">Our Store <i class="fa-solid fa-chevron-down"></i></button><div class="dropdown-menu"><a href="about.html">About Us</a><a href="contact.html#hours">Store Info</a><a href="about.html#staff">Meet Our Staff</a><a href="privacy.html">Privacy Policy</a><a href="terms.html">Terms of Use</a></div></div></nav><button class="menu-btn" id="menuBtn" aria-label="Open menu"><i class="fa-solid fa-bars"></i></button></div></header>`;
}
function footerHTML() {
  return `<footer class="site-footer"><div class="container"><div class="footer-grid"><div><img class="footer-logo" src="assets/images/logo.png" alt="All Star Auto Group"><p>Quality pre-owned vehicles, flexible financing, and friendly service in Poland, Ohio.</p><div class="footer-social"><a href="https://www.facebook.com/allstarautoohio" target="_blank"><i class="fa-brands fa-facebook-f"></i></a><a href="https://www.instagram.com/all_star_auto_ohio/" target="_blank"><i class="fa-brands fa-instagram"></i></a><a href="https://www.tiktok.com/@eddiewhitfield?lang=en" target="_blank"><i class="fa-brands fa-tiktok"></i></a></div></div><div class="footer-links"><h3>Quick Links</h3><a href="inventory.html">Inventory</a><a href="finance.html">Financing</a><a href="trade.html">Trade-In</a><a href="reviews.html">Reviews</a><a href="contact.html">Contact</a></div><div><h3>Contact</h3><p>${BUSINESS.address}</p><p><a href="tel:${BUSINESS.phoneHref}">${BUSINESS.phone}</a></p><p><a href="mailto:${BUSINESS.email}">${BUSINESS.email}</a></p></div><div><h3>Store Hours</h3><p>Mon–Fri: 9:00 AM–6:00 PM</p><p>Saturday: 9:00 AM–3:00 PM</p><p>Sunday: Closed</p></div></div><div class="footer-bottom">© 2026 All Star Auto Group LLC. All rights reserved. · <a href="privacy.html">Privacy</a> · <a href="terms.html">Terms</a></div></div></footer>`;
}
function initLayout() {
  document
    .getElementById("siteHeader")
    ?.insertAdjacentHTML("afterbegin", headerHTML());
  document
    .getElementById("siteFooter")
    ?.insertAdjacentHTML("afterbegin", footerHTML());
  document.body.insertAdjacentHTML(
    "beforeend",
    `<div class="floating"><a class="float-call" href="tel:${BUSINESS.phoneHref}" aria-label="Call"><i class="fa-solid fa-phone"></i><span>Call Now</span></a><a class="float-mail" href="mailto:${BUSINESS.email}" aria-label="Email"><i class="fa-solid fa-envelope"></i><span>Email Us</span></a><button class="float-top" id="topBtn" aria-label="Back to top"><i class="fa-solid fa-chevron-up"></i></button></div><div class="toast" id="toast"></div>`,
  );
  const menu = document.getElementById("mainNav"),
    btn = document.getElementById("menuBtn");
  btn?.addEventListener("click", () => {
    menu.classList.toggle("open");
    btn.innerHTML = menu.classList.contains("open")
      ? '<i class="fa-solid fa-xmark"></i>'
      : '<i class="fa-solid fa-bars"></i>';
  });
  document.getElementById("dropTrigger")?.addEventListener("click", () => {
    if (innerWidth <= 880)
      document.getElementById("storeDrop").classList.toggle("open");
  });
  const top = document.getElementById("topBtn");
  addEventListener("scroll", () => top.classList.toggle("show", scrollY > 500));
  top.addEventListener("click", () => scrollTo({ top: 0, behavior: "smooth" }));
  initReveal();
}
function initReveal() {
  const obs = new IntersectionObserver(
    (es) =>
      es.forEach((e) => {
        if (e.isIntersecting) {
          e.target.classList.add("visible");
          obs.unobserve(e.target);
        }
      }),
    { threshold: 0.1 },
  );
  document.querySelectorAll(".reveal").forEach((el) => obs.observe(el));
  window.revealObserver = obs;
}
function toast(msg) {
  const el = document.getElementById("toast");
  el.textContent = msg;
  el.classList.add("show");
  setTimeout(() => el.classList.remove("show"), 2600);
}
function handleDemoForm(e, label) {
  e.preventDefault();
  toast(
    `${label} saved as a demo. Connect Formspree later to receive it by email.`,
  );
  e.target.reset();
}
document.addEventListener("DOMContentLoaded", initLayout);
