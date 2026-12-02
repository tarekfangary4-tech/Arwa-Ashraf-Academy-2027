
document.addEventListener("DOMContentLoaded", function () {

  // تحديد روابط القائمة
  const navLinks = document.querySelectorAll(".nav-links a");

  // الانتقال السلس لأقسام الصفحة
  navLinks.forEach(function (link) {
    link.addEventListener("click", function () {
      const target = document.querySelector(
        link.getAttribute("href")
      );

      if (target) {
        target.scrollIntoView({
          behavior: "smooth",
          block: "start"
        });
      }
    });
  });

  // تأثير ظهور العناصر عند التمرير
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
  }

  // تحديث سنة حقوق النشر تلقائيا
  const copyright = document.querySelector(".copyright");

  if (copyright) {
    copyright.textContent =
      "جميع الحقوق محفوظة © " + new Date().getFullYear();
  }

  console.log("Arwa Ashraf Academy is ready");

});
