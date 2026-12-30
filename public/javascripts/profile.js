document.addEventListener("DOMContentLoaded", () => {

  // 1. Save Button Toggle
  document.querySelectorAll(".save-btn").forEach((btn) => {
    btn.addEventListener("click", (e) => {
      e.preventDefault();
      e.stopPropagation();
      if (btn.innerText === "Save") {
        btn.innerText = "Saved";
        btn.style.backgroundColor = "#111";
      } else {
        btn.innerText = "Save";
        btn.style.backgroundColor = "#e60023";
      }
    });
  });

  // 2. Like Heart Toggle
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

  // 3. Edit Profile
  const editBtn = document.getElementById("editProfileBtn");
  if (editBtn) {
    editBtn.addEventListener("click", () => {
      const name = prompt("Enter new name:", document.getElementById("userName").innerText);
      const bio = prompt("Enter new bio:", document.getElementById("userBio").innerText);
      if (name) document.getElementById("userName").innerText = name;
      if (bio) document.getElementById("userBio").innerText = bio;
    });
  }

  // 4. Share Profile
  const shareBtn = document.getElementById("shareProfileBtn");
  if (shareBtn) {
    shareBtn.addEventListener("click", () => {
      navigator.clipboard.writeText(window.location.href);
      shareBtn.innerHTML = '<i class="fas fa-check"></i> Copied!';
      setTimeout(() => {
        shareBtn.innerHTML = '<i class="fas fa-share"></i> Share';
      }, 2000);
    });
  }

  // 5. Open Post Modal on Pin Click
  const modal = document.getElementById("postModal");
  const modalImg = document.getElementById("modalImg");
  const modalTitle = document.getElementById("modalTitle");
  const modalLikes = document.getElementById("modalLikes");
  const closeModal = document.querySelector(".close-modal");

  document.querySelectorAll(".pin-card").forEach((card) => {
    card.addEventListener("click", () => {
      const img = card.querySelector("img").src;
      const title = card.querySelector(".pin-title").innerText;
      const likes = card.querySelector(".like-count").innerText;

      modalImg.src = img;
      modalTitle.innerText = title;
      modalLikes.innerText = likes;
      modal.style.display = "flex";
    });
  });

  if (closeModal) {
    closeModal.addEventListener("click", () => {
      modal.style.display = "none";
    });
  }

  window.addEventListener("click", (e) => {
    if (e.target === modal) modal.style.display = "none";
  });

});