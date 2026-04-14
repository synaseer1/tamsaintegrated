document.addEventListener("DOMContentLoaded", function () {
    const counters = document.querySelectorAll(".stat-item .counter");

    const countUp = (element, target) => {
      let count = 0;
      const increment = Math.ceil(target / 100);  // Adjust speed here

      const updateCount = () => {
        if (count < target) {
          count += increment;
          element.innerText = count + "+";
          setTimeout(updateCount, 15);  // Adjust timing here
        } else {
          element.innerText = target + "+";  // Ensure it reaches the target
        }
      };

      updateCount();
    };

    const observerOptions = {
      root: null, // Observe visibility relative to the viewport
      threshold: 0.5, // Trigger when 50% of the element is visible
    };

    const observerCallback = (entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          const target = +entry.target.getAttribute("data-target");
          countUp(entry.target, target);
          observer.unobserve(entry.target); // Stop observing after animation starts
        }
      });
    };

    const observer = new IntersectionObserver(observerCallback, observerOptions);

    counters.forEach(counter => {
      observer.observe(counter); // Start observing each counter element
    });
  });