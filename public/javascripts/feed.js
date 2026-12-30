document.addEventListener("DOMContentLoaded", () => {
  
  // 1. Like Button (Heart) Toggle - Frontend count
  document.querySelectorAll(".likes").forEach((like) => {
    like.addEventListener("click", (e) => {
      e.preventDefault();
      e.stopPropagation();
      const countSpan = like.querySelector(".like-count");
      const icon = like.querySelector("i");
      let count = parseInt(countSpan.innerText);

      if (icon.classList.contains("far")) {
        icon.classList.remove("far");
        icon.classList.add("fas");
        icon.style.color = "#e60023";
        countSpan.innerText = count + 1;
      } else {
        icon.classList.remove("fas");
        icon.classList.add("far");
        icon.style.color = "#767676";
        countSpan.innerText = count - 1;
      }
    });
  });

  // 2. Pin Card par click karne se kuch karna ho (optional)
  document.querySelectorAll(".pin-card").forEach((card) => {
    card.addEventListener("click", () => {
      const img = card.querySelector("img").src;
      console.log("Clicked image:", img);
      // Yahan modal open karne ka code aa sakta hai
    });
  });

});