// Set your target birthday date
const targetDate = new Date("August 12, 2025 00:00:00").getTime();

const countdown = () => {
  const now = new Date().getTime();
  const distance = targetDate - now;

  let days = Math.floor(distance / (1000 * 60 * 60 * 24));
  let hours = Math.floor((distance % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
  let minutes = Math.floor((distance % (1000 * 60 * 60)) / (1000 * 60));
  let seconds = Math.floor((distance % (1000 * 60)) / 1000);

  document.getElementById("days").innerHTML = days < 10 ? '0' + days : days;
  document.getElementById("hours").innerHTML = hours < 10 ? '0' + hours : hours;
  document.getElementById("minutes").innerHTML = minutes < 10 ? '0' + minutes : minutes;
  document.getElementById("seconds").innerHTML = seconds < 10 ? '0' + seconds : seconds;

  if (distance <= 0) {
    clearInterval(timer);
    document.getElementById("countdown").innerHTML = "🎉 It's Vaidehi's Birthday! 🎉";
    document.getElementById("revealBtn").style.display = "inline-block";
  }
};

// Start the countdown
const timer = setInterval(countdown, 1000);

// Handle "Reveal" button click
document.addEventListener("DOMContentLoaded", () => {
  const revealBtn = document.getElementById("revealBtn");
  revealBtn.addEventListener("click", () => {
    window.location.href = "wish.html";
  });
});
