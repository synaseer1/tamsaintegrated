
  document.querySelectorAll('.view-all-btn').forEach(button => {
    button.addEventListener('click', function (e) {
      e.preventDefault(); // Prevent immediate navigation to allow ripple effect

      // Create ripple effect
      const ripple = document.createElement('span');
      const rect = this.getBoundingClientRect();
      const x = e.clientX - rect.left;
      const y = e.clientY - rect.top;

      // Position the ripple effect
      ripple.style.left = `${x - 50}px`;  // Adjust for center position
      ripple.style.top = `${y - 50}px`;   // Adjust for center position

      // Apply ripple to the button
      this.appendChild(ripple);

      // Animate ripple
      setTimeout(() => {
        ripple.remove();
      }, 600);  // Duration of the ripple animation

      // Redirect to the link after the ripple animation
      setTimeout(() => {
        window.location.href = this.href;
      }, 600); // Same as the ripple duration
    });
  });

