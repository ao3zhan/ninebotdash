(function () {
  "use strict";

  var tocDetails = document.querySelector(".ninebotdash_docs-toc");
  var tocLinks = Array.from(document.querySelectorAll(".ninebotdash_docs-toc nav a"));
  var sections = Array.from(document.querySelectorAll(".ninebotdash_docs-section[id]"));
  var dialog = document.getElementById("ninebotdash_docs-dialog");
  var dialogImage = dialog ? dialog.querySelector("img") : null;
  var dialogClose = dialog ? dialog.querySelector(".ninebotdash_docs-dialog-close") : null;

  if (tocDetails && window.innerWidth <= 900) {
    tocDetails.open = false;
  }

  tocLinks.forEach(function (link) {
    link.addEventListener("click", function () {
      if (window.innerWidth <= 900 && tocDetails) {
        tocDetails.open = false;
      }
    });
  });

  if ("IntersectionObserver" in window && sections.length) {
    var sectionObserver = new IntersectionObserver(
      function (entries) {
        entries.forEach(function (entry) {
          if (!entry.isIntersecting) {
            return;
          }
          tocLinks.forEach(function (link) {
            link.classList.toggle("is-active", link.getAttribute("href") === "#" + entry.target.id);
          });
        });
      },
      { rootMargin: "-16% 0px -68% 0px", threshold: 0 }
    );

    sections.forEach(function (section) {
      sectionObserver.observe(section);
    });
  }

  if (dialog && dialogImage) {
    document.querySelectorAll(".ninebotdash_docs-figure-btn").forEach(function (button) {
      button.addEventListener("click", function () {
        var image = button.querySelector("img");
        if (!image) {
          return;
        }
        dialogImage.src = image.currentSrc || image.src;
        dialogImage.alt = image.alt;
        dialog.showModal();
      });
    });

    if (dialogClose) {
      dialogClose.addEventListener("click", function () {
        dialog.close();
      });
    }

    dialog.addEventListener("click", function (event) {
      if (event.target === dialog) {
        dialog.close();
      }
    });
  }
})();
