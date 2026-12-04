
const form = document.getElementById("problem-form");
const input = document.getElementById("problem-input");
const result = document.getElementById("result");

form.addEventListener("submit", async function(event) {
  event.preventDefault();

  const problem = input.value.trim();

  if (!problem) {
    result.textContent = "Please describe your problem first.";
    return;
  }

  result.textContent = "Sending your problem...";

  try {
    const response = await fetch("/api/solve", {
      method: "POST",
      headers: {
        "Content-Type": "application/json"
      },
      body: JSON.stringify({ problem: problem })
    });

    const data = await response.json();

    if (!response.ok) {
      throw new Error(data.error || "Something went wrong.");
    }

result.textContent = data.answer;

  } catch (error) {
    result.textContent = "Error: " + error.message;
  }
});

// Photo Resizer
const photoInput = document.getElementById("photo-input");
const photoWidth = document.getElementById("photo-width");
const photoHeight = document.getElementById("photo-height");
const resizePhoto = document.getElementById("resize-photo");
const photoCanvas = document.getElementById("photo-canvas");
const downloadPhoto = document.getElementById("download-photo");

if (resizePhoto) {
  resizePhoto.addEventListener("click", function () {
    const file = photoInput.files[0];
    const width = Number(photoWidth.value);
    const height = Number(photoHeight.value);

    if (!file) {
      alert("Please select a photo first!");
      return;
    }

    if (width <= 0 || height <= 0 || width > 5000 || height > 5000) {
      alert("Enter a width and height between 1 and 5000 pixels.");
      return;
    }

    const image = new Image();
    image.onload = function () {
      photoCanvas.width = width;
      photoCanvas.height = height;

      const context = photoCanvas.getContext("2d");
      context.drawImage(image, 0, 0, width, height);

      downloadPhoto.href = photoCanvas.toDataURL("image/png");
      downloadPhoto.style.display = "inline";
      downloadPhoto.textContent = "Download Resized Photo";
    };

    image.onerror = function () {
      alert("Could not load this photo.");
    };

    image.src = URL.createObjectURL(file);
  });
}

// Age Calculator
const birthDate = document.getElementById("birth-date");
const calculateAge = document.getElementById("calculate-age");
const ageResult = document.getElementById("age-result");

if (calculateAge) {
  calculateAge.addEventListener("click", function () {
    if (!birthDate.value) {
      ageResult.textContent = "Please select your birth date.";
      return;
    }

    const birth = new Date(birthDate.value + "T00:00:00");
    const today = new Date();

    if (birth > today) {
      ageResult.textContent = "Birth date cannot be in the future.";
      return;
    }

    let years = today.getFullYear() - birth.getFullYear();
    let months = today.getMonth() - birth.getMonth();
    let days = today.getDate() - birth.getDate();

    if (days < 0) {
      months--;
      const previousMonthDays = new Date(
        today.getFullYear(),
        today.getMonth(),
        0
      ).getDate();
      days += previousMonthDays;
    }

    if (months < 0) {
      years--;
      months += 12;
    }

    ageResult.textContent =
      "Your Age: " + years + " years, " +
      months + " months, " + days + " days.";
  });
}
