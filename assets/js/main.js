
document.addEventListener("DOMContentLoaded", function () {

  // عناصر القائمة الجانبية
  const menuToggle = document.getElementById("menuToggle");
  const sidebar = document.getElementById("sidebar");
  const closeSidebar = document.getElementById("closeSidebar");
  const overlay = document.getElementById("sidebarOverlay");
  const sidebarLinks = document.querySelectorAll(".sidebar-links a");

  // فتح القائمة
  function openMenu() {
    if (!sidebar || !overlay) return;

    sidebar.classList.add("active");
    overlay.classList.add("active");
    document.body.classList.add("sidebar-open");

    if (menuToggle) {
      menuToggle.setAttribute("aria-expanded", "true");
      menuToggle.setAttribute("aria-label", "إغلاق القائمة");
    }
  }

  // إغلاق القائمة
  function closeMenu() {
    if (!sidebar || !overlay) return;

    sidebar.classList.remove("active");
    overlay.classList.remove("active");
    document.body.classList.remove("sidebar-open");

    if (menuToggle) {
      menuToggle.setAttribute("aria-expanded", "false");
      menuToggle.setAttribute("aria-label", "فتح القائمة");
    }
  }

  // زر فتح القائمة
  if (menuToggle) {
    menuToggle.addEventListener("click", function () {
      if (sidebar.classList.contains("active")) {
        closeMenu();
      } else {
        openMenu();
      }
    });
  }

  // زر الإغلاق
  if (closeSidebar) {
    closeSidebar.addEventListener("click", closeMenu);
  }

  // الضغط خارج القائمة
  if (overlay) {
    overlay.addEventListener("click", closeMenu);
  }

  // إغلاق القائمة بعد اختيار القسم
  sidebarLinks.forEach(function (link) {
    link.addEventListener("click", function () {
      closeMenu();
    });
  });

  // الإغلاق بزر Escape
  document.addEventListener("keydown", function (event) {
    if (event.key === "Escape") {
      closeMenu();
    }
  });

  // تأثير ظهور البطاقات
  const animatedElements = document.querySelectorAll(
    ".about-card, .stage-card, .contact-card"
  );

  if ("IntersectionObserver" in window) {

    const observer = new IntersectionObserver(
      function (entries) {

        entries.forEach(function (entry) {

          if (entry.isIntersecting) {
            entry.target.classList.add("visible");
            observer.unobserve(entry.target);
          }

        });

      },
      {
        threshold: 0.12
      }
    );

    animatedElements.forEach(function (element) {
      element.classList.add("reveal");
      observer.observe(element);
    });

  } else {
    animatedElements.forEach(function (element) {
      element.classList.add("visible");
    });
  }

  // تحديث سنة حقوق النشر
  const copyright = document.querySelector(".copyright");

  if (copyright) {
    copyright.textContent =
      "جميع الحقوق محفوظة © " + new Date().getFullYear();
  }

  console.log("Arwa Ashraf Academy is ready");

});
