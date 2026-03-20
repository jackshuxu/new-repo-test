document.getElementById("lol-btn").addEventListener("click", () => {
  document.querySelector("#hero h1").textContent = "lol";
});

document.querySelectorAll('a[href^="#"]').forEach(link => {
  link.addEventListener("click", e => {
    e.preventDefault();
    const target = document.querySelector(link.getAttribute("href"));
    if (target) target.scrollIntoView({ behavior: "smooth" });
  });
});
