let selectedServices = [];
    
  function selectService(button, service) {
      if (selectedServices.includes(service)) {
          // Remove from selection
          selectedServices = selectedServices.filter(item => item !== service);
          button.classList.remove("selected");
      } else {
          // Add to selection
          selectedServices.push(service);
          button.classList.add("selected");
      }
      // Store selected services in hidden input
      document.getElementById("selectedServices").value = selectedServices.join(", ");
  }


  gsap.registerPlugin(ScrollTrigger);

  gsap.from(".right-image", {
    scrollTrigger: {
      trigger: ".right-side",
      start: "top 80%",
      toggleActions: "play none none none",
    },
    opacity: 0,
    scale: 0.5,
    y: 80,
    duration: 1.2,
    ease: "power3.out",
    stagger: 0.3
  });