 function filterImages(category, button = null) {
  const buttons = document.querySelectorAll(".filter-btn");
  buttons.forEach(btn => btn.classList.remove("active"));
  if (button) button.classList.add("active");

  const images = document.querySelectorAll(".image-wrapper");
  images.forEach((img) => {
    const match = category === 'all' || img.classList.contains(category);
    img.classList.toggle('hidden', !match);
  });
}

window.addEventListener('DOMContentLoaded', () => {
  const params = new URLSearchParams(window.location.search);
  const category = params.get('category') || 'all';
  const button = document.querySelector(`.filter-btn[onclick*="${category}"]`);
  filterImages(category, button);
});