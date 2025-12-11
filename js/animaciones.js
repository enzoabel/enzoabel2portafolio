document.addEventListener("DOMContentLoaded", () => {
  const imagenes = document.querySelectorAll(".imagen-container img, .imagen-conocimientos");

  // --- Animación inicial al cargar ---
  imagenes.forEach(img => {
    img.classList.add("cargar", "animar", "parallax-activo");
  });

  // --- Animación al scrollear (fade + slide dinámico) ---
  const observer = new IntersectionObserver((entradas) => {
    entradas.forEach((entrada) => {
      if (entrada.isIntersecting) {
        entrada.target.classList.add("visible");
      } else {
        entrada.target.classList.remove("visible");
      }
    });
  }, { threshold: 0.2 });

  imagenes.forEach(img => observer.observe(img));

  // --- Parallax dinámico en scroll ---
  window.addEventListener("scroll", () => {
    const scrollY = window.scrollY;
    imagenes.forEach((img, i) => {
      const velocidad = (i % 2 === 0) ? 0.15 : 0.25; // movimiento diferente por imagen
      const desplazamiento = scrollY * velocidad;
      img.style.transform = `translateY(${desplazamiento}px) scale(1.02)`;
    });
  });
});
// --- Animación del título interactivo ---
document.addEventListener("DOMContentLoaded", () => {
  const titulo = document.querySelector(".titulo-principal");

  if (titulo) {
    // Aparece suavemente al cargar
    titulo.classList.add("cargar");

    // Movimiento dinámico con el mouse (efecto parallax suave)
    titulo.addEventListener("mousemove", (e) => {
      const { offsetX, offsetY, target } = e;
      const ancho = target.offsetWidth;
      const alto = target.offsetHeight;
      const moverX = (offsetX / ancho - 0.5) * 15;
      const moverY = (offsetY / alto - 0.5) * 15;
      titulo.style.transform = `rotateX(${moverY}deg) rotateY(${moverX}deg) scale(1.05)`;
    });

    titulo.addEventListener("mouseleave", () => {
      titulo.style.transform = "rotateX(0deg) rotateY(0deg) scale(1)";
    });
  }
});
