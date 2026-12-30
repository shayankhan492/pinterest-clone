document.addEventListener("DOMContentLoaded", () => {
  
  // 1. Like Button (Heart) Toggle - Frontend count
  document.querySelectorAll(".likes").forEach((likeBtn) => {
    likeBtn.addEventListener("click", async (e) => {
      e.preventDefault();
      e.stopPropagation();

      // Card se postId nikalo
      const card = likeBtn.closest(".pin-card");
      const postId = card.getAttribute("data-post-id");
      if (!postId) return;

      try {
        const response = await fetch(`/like/${postId}`, {
          method: "POST",
          headers: { "Content-Type": "application/json" }
        });
        const data = await response.json();

        if (data.likesCount !== undefined) {
          const countSpan = likeBtn.querySelector(".like-count");
          const icon = likeBtn.querySelector("i");
          countSpan.innerText = data.likesCount;

          // Icon color toggle
          if (data.liked) {
            icon.style.color = "#e60023";
          } else {
            icon.style.color = "#767676";
          }
        }
      } catch (err) {
        console.error("Like error:", err);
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