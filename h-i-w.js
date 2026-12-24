const stepsData = [
  {
    id: 1,
    category: "input",
    title: "Upload or Paste Link",
    text: "Drop an MP4 file or paste any YouTube, podcast, or webinar link into ClipGenius.",
    minutes: 1
  },
  {
    id: 2,
    category: "ai",
    title: "AI Hook Detection",
    text: "Our AI scans speech, pacing, and energy spikes to surface the most engaging moments.",
    minutes: 2
  },
  {
    id: 3,
    category: "ai",
    title: "Auto Reframe & Captions",
    text: "Active speaker tracking crops to 9:16 vertical and generates bold, animated captions.",
    minutes: 2
  },
  {
    id: 4,
    category: "export",
    title: "Export & Publish",
    text: "Download in HD and share directly to TikTok, Instagram Reels, and YouTube Shorts.",
    minutes: 1
  }
];

function renderSteps(filter = "all", callback = null) {
  const grid = document.getElementById("hiw-grid");
  const summary = document.getElementById("hiw-summary");

  const list = filter === "all"
    ? stepsData
    : stepsData.filter((item) => item.category === filter);

  grid.innerHTML = list
    .map(
      (item) => `
      <article class="hiw-card">
        <span class="hiw-step-num">Step ${item.id}</span>
        <h3>${item.title}</h3>
        <p>${item.text}</p>
        <p class="hiw-time">~${item.minutes} min</p>
      </article>
    `
    )
    .join("");

  const total = list.reduce((sum, item) => sum + item.minutes, 0);
  summary.textContent = `Showing ${list.length} step(s) — Estimated total time: ${total} min`;

  if (typeof callback === "function") {
    callback();
  }
}

function setupForm() {
  const form = document.getElementById("hiw-form");
  const feedback = document.getElementById("hiw-feedback");

  form.addEventListener("submit", (e) => {
    e.preventDefault();

    const name = document.getElementById("hiw-name").value.trim();
    const email = document.getElementById("hiw-email").value.trim().toLowerCase();
    const url = document.getElementById("hiw-url").value.trim();

    document.getElementById("err-name").textContent = "";
    document.getElementById("err-email").textContent = "";
    document.getElementById("err-url").textContent = "";
    feedback.textContent = "";
    feedback.className = "hiw-feedback";

    let valid = true;

    if (name.length < 3) {
      document.getElementById("err-name").textContent = "Enter at least 3 characters.";
      valid = false;
    }

    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      document.getElementById("err-email").textContent = "Enter a valid email address.";
      valid = false;
    }

    if (!/^https?:\/\/.+/.test(url)) {
      document.getElementById("err-url").textContent = "URL must start with http:// or https://";
      valid = false;
    }

    if (!valid) {
      feedback.textContent = "Please fix the errors above.";
      feedback.classList.add("bad");
      return;
    }

    feedback.textContent = "Analyzing your video link...";
    setTimeout(() => {
      const cleanName = name.charAt(0).toUpperCase() + name.slice(1);
      feedback.textContent = `Done, ${cleanName}! A sample plan has been sent to ${email}.`;
      feedback.classList.add("ok");
      form.reset();
    }, 800);
  });
}

function setupDate() {
  const now = new Date();
  document.getElementById("hiw-year").textContent = now.getFullYear();
  document.getElementById("hiw-date").textContent = `Last updated: ${now.toLocaleDateString("en-GB")}`;
}

$(document).ready(() => {
  setupDate();
  setupForm();
  renderSteps("all", () => {
    $(".hiw-card").hide().fadeIn(300);
  });

  $(".hiw-filter-btn").on("click", function () {
    $(".hiw-filter-btn").removeClass("is-active");
    $(this).addClass("is-active");
    const category = $(this).data("filter");

    renderSteps(category, () => {
      $(".hiw-card").hide().fadeIn(220);
    });
  });
});