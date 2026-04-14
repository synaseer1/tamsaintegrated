function toggleAnswer(element) {
  element.classList.toggle('active');
  const answer = element.nextElementSibling;
  answer.classList.toggle('active');
  
  if (answer.classList.contains('active')) {
    answer.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
  }
}
