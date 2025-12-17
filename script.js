// Initialize Lenis
const lenis = new Lenis({
  autoRaf: true,
});

// Listen for the scroll event and log the event data
lenis.on("scroll", (e) => {
  console.log(e);
});

function formatLocalTime() {
  const now = new Date();

  // Get local hours and minutes
  let hours = now.getHours();
  const minutes = now.getMinutes();
  const ampm = hours >= 12 ? "PM" : "AM";

  hours = hours % 12;
  hours = hours ? hours : 12;

  // Get UTC offset in hours
  const offset = -now.getTimezoneOffset() / 60;
  const offsetStr = `UTC${offset >= 0 ? "+" : ""}${offset}`;

  // Final formatted time
  return `${hours}:${minutes.toString().padStart(2, "0")} ${ampm} ${offsetStr}`;
}

document.getElementById("time").textContent = formatLocalTime();

// Optional: Update every minute
setInterval(() => {
  document.getElementById("time").textContent = formatLocalTime();
}, 60000);

let alart = document.getElementById("alart");

document.getElementById("ok-btn").addEventListener("click", function () {
  alart.style.opacity = "0"; // fade out

  setTimeout(() => {
    alart.style.display = "none"; // hide after animation
  }, 500); // duration same as transition
});

