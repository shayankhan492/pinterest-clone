document.addEventListener("DOMContentLoaded", () => {
  const dropZone = document.getElementById("dropZone");
  const fileInput = document.getElementById("fileInput");
  const dropContent = document.getElementById("dropContent");
  const previewContainer = document.getElementById("previewContainer");
  const imagePreview = document.getElementById("imagePreview");
  const changeImageBtn = document.getElementById("changeImageBtn");

  if (!dropZone || !fileInput) return;

  // Click on drop zone opens file picker
  dropZone.addEventListener("click", (e) => {
    if (e.target !== changeImageBtn) {
      fileInput.click();
    }
  });

  // Show preview when file selected
  fileInput.addEventListener("change", function () {
    const file = this.files[0];
    if (file) {
      const reader = new FileReader();
      reader.onload = function (e) {
        imagePreview.src = e.target.result;
        dropContent.style.display = "none";
        previewContainer.style.display = "block";
      };
      reader.readAsDataURL(file);
    }
  });

  // Dragover visual effect
  dropZone.addEventListener("dragover", (e) => {
    e.preventDefault();
    dropZone.classList.add("dragover");
  });

  dropZone.addEventListener("dragleave", () => {
    dropZone.classList.remove("dragover");
  });

  // Drop file
  dropZone.addEventListener("drop", (e) => {
    e.preventDefault();
    dropZone.classList.remove("dragover");
    const files = e.dataTransfer.files;
    if (files.length > 0) {
      fileInput.files = files;
      fileInput.dispatchEvent(new Event("change"));
    }
  });

  // Change image button
  if (changeImageBtn) {
    changeImageBtn.addEventListener("click", (e) => {
      e.stopPropagation();
      fileInput.click();
    });
  }
});