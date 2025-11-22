// Вращение цветочка при скролле
const flower = document.getElementById("flower");
let rotation = 0;
let lastScrollPosition = 0;

window.addEventListener("scroll", () => {
  // Получаем текущую позицию скролла
  const currentScrollPosition = window.pageYOffset;
  
  // Вычисляем направление скролла
  const scrollDifference = currentScrollPosition - lastScrollPosition;
  
  // Увеличиваем или уменьшаем вращение в зависимости от направления
  rotation += scrollDifference * 0.5; // 0.5 - скорость вращения
  
  // Применяем вращение
  flower.style.transform = `rotate(${rotation}deg) scale(${1 + Math.abs(scrollDifference) * 0.01})`;
  
  // Обновляем последнюю позицию
  lastScrollPosition = currentScrollPosition;
  
  // Возвращаем обычный размер через небольшую задержку
  setTimeout(() => {
    flower.style.transform = `rotate(${rotation}deg) scale(1)`;
  }, 100);
});

// Анимация секций при появлении на экране
const sections = document.querySelectorAll(".section");

const observer = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add("in-view");
    }
  });
}, { threshold: 0.2 });

sections.forEach(section => observer.observe(section));

// Обработка формы контактов
document.getElementById("contactForm")
  .addEventListener("submit", (e) => {
    e.preventDefault();
    alert("Спасибо! Ваше сообщение отправлено.");
    e.target.reset();
});

// ----------------------------------
// 🌗 ПЕРЕКЛЮЧЕНИЕ ТЕМЫ
// ----------------------------------

const themeToggle = document.getElementById("themeToggle");

// Загружаем тему из localStorage
if (localStorage.getItem("theme") === "dark") {
  document.body.classList.add("dark-theme");
}

// Клик по переключателю
themeToggle.addEventListener("click", () => {
  document.body.classList.toggle("dark-theme");

  // сохраняем
  if (document.body.classList.contains("dark-theme")) {
    localStorage.setItem("theme", "dark");
  } else {
    localStorage.setItem("theme", "light");
  }
});

// Плавная прокрутка для навигационных ссылок
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
  anchor.addEventListener('click', function (e) {
    e.preventDefault();
    const targetId = this.getAttribute('href');
    if (targetId === '#') return;
    
    const targetElement = document.querySelector(targetId);
    if (targetElement) {
      window.scrollTo({
        top: targetElement.offsetTop - 80,
        behavior: 'smooth'
      });
    }
  });
});


// Дополнительный эффект: цветок следует за курсором (опционально)
// Раскомментируй этот код, если хочешь, чтобы цветок немного двигался за мышкой
/*
let mouseX = 0;
let mouseY = 0;
let flowerX = 0;
let flowerY = 0;

document.addEventListener("mousemove", (e) => {
  mouseX = e.clientX;
  mouseY = e.clientY;
});

function animateFlower() {
  // Плавное следование за курсором
  flowerX += (mouseX - flowerX) * 0.05;
  flowerY += (mouseY - flowerY) * 0.05;
  
  flower.style.left = flowerX + 'px';
  flower.style.top = flowerY + 'px';
  
  requestAnimationFrame(animateFlower);
}

animateFlower();
*/