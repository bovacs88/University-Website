document.addEventListener('DOMContentLoaded', function() {
  const navLinks = document.querySelectorAll('nav a');

  navLinks.forEach(link => {
      link.addEventListener('click', function(e) {
          
          if (link.getAttribute('href').startsWith('#')) {
              e.preventDefault();

              const targetId = link.getAttribute('href').substring(1);
              const targetSection = document.getElementById(targetId);

              if (targetSection) {
                  window.scrollTo({
                      top: targetSection.offsetTop - 50, 
                      behavior: 'smooth'
                  });
              }
          }
          
      });
  });
});
function scrollToSection(id) {
    const targetSection = document.getElementById(id);
    if (targetSection) {
        window.scrollTo({
            top: targetSection.offsetTop - 50,
            behavior: 'smooth'
        });
    }
}
document.getElementById("registerForm")?.addEventListener("submit", function (e) {
    e.preventDefault();
    alert("Registered successfully!");
  });
  











  const eventSelect = document.getElementById('eventSelect');
const materialsSection = document.getElementById('materialsSection');
const materialsList = document.getElementById('materialsList');

const eventMaterials = {
  "AI & Machine Learning Workshop": [
    "✅ Workshop Slides (PDF)",
    "✅ Sample Code Notebooks",
    "✅ Recording Link"
  ],
  "Football Tournament": [
    "✅ Rules & Regulations PDF",
    "✅ Team List",
    "✅ Schedule Poster"
  ],
  "Art & Creativity Day": [
    "✅ Art Gallery Photos",
    "✅ Materials List",
    "✅ Feedback Form"
  ]
};

eventSelect.addEventListener('change', function () {
  const selectedEvent = eventSelect.value;
  
  if (selectedEvent && eventMaterials[selectedEvent]) {
    materialsList.innerHTML = ""; // Clear previous materials
    eventMaterials[selectedEvent].forEach(item => {
      const li = document.createElement('li');
      li.textContent = item;
      materialsList.appendChild(li);
    });
    materialsSection.style.display = 'block';
  } else {
    materialsSection.style.display = 'none';
  }
});

















