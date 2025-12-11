// ===========================================
// CONFIGURACIÓN INICIAL Y DECLARACIÓN DE CONSTANTES
// ===========================================

// Constantes para el tema (Modo Oscuro/Claro)
const body = document.body;
const btnTheme = document.getElementById("toggleTheme");

// Constantes para el Formulario, Pop-up y Errores
const form = document.getElementById('formulario-contacto');
const popupFondo = document.getElementById('popupConfirmacion');
const btnCerrarPopup = document.getElementById('btnCerrarPopup');
const contenedorForm = document.getElementById('contenedorFormulario'); // El contenedor del formulario flotante
const btnAbrir = document.getElementById('btnAbrirFormulario'); // El botón flotante de "Contáctame"

// Constantes de los campos del formulario
const nombreInput = document.getElementById('nombre');
const emailInput = document.getElementById('email');
const mensajeTextarea = document.getElementById('mensaje');
const errorNombre = document.getElementById('error-nombre');
const errorEmail = document.getElementById('error-email');
const errorMensaje = document.getElementById('error-mensaje');
const contador = document.getElementById('contador-caracteres');
const contadorElemento = document.getElementById('contadorVisitas');

// ===========================================
// 1. LÓGICA DEL MODO OSCURO
// ===========================================

// Cargar tema guardado
const saved = localStorage.getItem("theme");
if (saved === "dark") {
    body.classList.add("dark");
    btnTheme.textContent = "☀️";
} else {
    btnTheme.textContent = "🌙";
}

// Alternar tema
if (btnTheme) {
    btnTheme.addEventListener("click", () => {
        body.classList.toggle("dark");
        const theme = body.classList.contains("dark") ? "dark" : "light";
        localStorage.setItem("theme", theme);
        btnTheme.textContent = theme === "dark" ? "☀️" : "🌙";
    });
}

// ===========================================
// 2. FUNCIÓN DE SCROLL
// ===========================================

function scrollToTop() {
    window.scrollTo({ top: 0, behavior: "smooth" });
}
// Las funciones 'mostrarSeccion' y 'scrollToSection' estaban en el HTML, 
// así que no hace falta declararlas aquí, pero las dejamos si las usas en otro lado.

// ===========================================
// 3. LÓGICA PARA ABRIR/CERRAR EL FORMULARIO FLOTANTE
// ===========================================

if (btnAbrir && contenedorForm) {
    console.log('DEBUG: Listener para abrir/cerrar formulario flotante añadido.');
    
    // El método .toggle() se encarga de quitar/poner la clase 'oculto'
    btnAbrir.addEventListener('click', () => {
        contenedorForm.classList.toggle('oculto');
        
        const estado = contenedorForm.classList.contains('oculto') ? 'OCULTO' : 'VISIBLE';
        console.log(`JS: Formulario de Contacto alternado. Nuevo estado: ${estado}`); 
    });
}

// ===========================================
// 4. LÓGICA DE VALIDACIÓN Y ENVÍO DE FORMULARIO
// ===========================================

// --- A. Contador de Caracteres ---
const LIMITE_MAXIMO = 200;

function actualizarContador() {
    if (!mensajeTextarea || !contador) return;
    
    const longitudActual = mensajeTextarea.value.length;
    const restantes = LIMITE_MAXIMO - longitudActual;
    contador.textContent = `${restantes} caracteres restantes`;

    contador.style.color = (restantes <= 20) ? 'red' : 'var(--text-color, #666)';
    
    // También valida el mensaje mientras se escribe (solo si es la textarea)
    validarCampo(mensajeTextarea, errorMensaje, 'El mensaje es obligatorio y debe tener al menos 10 caracteres.');
}

if (mensajeTextarea) {
    mensajeTextarea.addEventListener('input', actualizarContador);
    // Ejecutar al cargar para mostrar el conteo inicial
    actualizarContador(); 
}

// --- B. Función de Validación General ---

function validarCampo(inputElement, errorElement, mensaje) {
    let isValid = true;
    const value = inputElement.value.trim();

    if (value === '') {
        errorElement.textContent = mensaje.split(' y ')[0];
        isValid = false;
    } else if (inputElement.id === 'email' && !/^[^@]+@[^@]+\.[a-zA-Z]{2,}$/.test(value)) {
        errorElement.textContent = 'Introduce un email válido (ej: usuario@dominio.com).';
        isValid = false;
    } else if (inputElement.id === 'mensaje' && value.length < 10) {
        errorElement.textContent = 'El mensaje debe tener al menos 10 caracteres.';
        isValid = false;
    } else {
        errorElement.textContent = '';
    }

    inputElement.style.borderColor = isValid ? '#ccc' : '#c0392b';
    return isValid;
}

// --- C. Lógica de Envío del Formulario (Interceptar y Validar) ---
if (form && contenedorForm && popupFondo) {
    form.addEventListener('submit', function(event) {
        event.preventDefault();

        // 1. Ejecutar todas las validaciones
        const esNombreValido = validarCampo(nombreInput, errorNombre, 'El nombre es obligatorio.');
        const esEmailValido = validarCampo(emailInput, errorEmail, 'El email es obligatorio y debe ser válido.');
        const esMensajeValido = validarCampo(mensajeTextarea, errorMensaje, 'El mensaje es obligatorio y debe tener al menos 10 caracteres.');

        // 2. Verificar si todos son válidos
        if (esNombreValido && esEmailValido && esMensajeValido) {
            console.log('Formulario válido. Simulando envío...');
            
            // 3. Mostrar el pop-up de confirmación
            popupFondo.classList.remove('oculto-popup');

            // 4. Limpiar el formulario y ocultar
            form.reset();
            contenedorForm.classList.add('oculto');
            actualizarContador(); 
        } else {
            console.log('Formulario inválido. Corrige los errores.');
        }
    });
}

// --- D. Lógica para Cerrar el Pop-up ---
if (btnCerrarPopup && popupFondo) {
    btnCerrarPopup.addEventListener('click', () => {
        popupFondo.classList.add('oculto-popup');
    });
    
    // Permitir cerrar el pop-up haciendo click en el fondo oscuro
    popupFondo.addEventListener('click', (e) => {
        if (e.target === popupFondo) {
            popupFondo.classList.add('oculto-popup');
        }
    });
}

// ===========================================
// 5. LÓGICA DEL CONTADOR DE VISITAS
// ===========================================

let visitas = localStorage.getItem('contador_portafolio');

if (visitas) {
    visitas = parseInt(visitas) + 1;
} else {
    visitas = 1;
}

localStorage.setItem('contador_portafolio', visitas);

if (contadorElemento) {
    contadorElemento.textContent = `Visitas totales: ${visitas}`;
}

// ===========================================
// 6. GENERACIÓN DINÁMICA DE CONTENIDO
// ===========================================

// --- A. Contenido "Lo que sé hacer" ---
const habilidades = [
    "Desarrollo web con HTML, CSS y JavaScript",
    "Diseño de interfaces de usuario (UI)",
    "Trabajo en equipo y colaboración en proyectos",
    "Manejo de herramientas como Figma, VS Code y GitHub",
    "Debugging y optimización de código",
    "Uso de LocalStorage para almacenamiento local"
];
function cargarConocimientos() {
    const contenedor = document.getElementById('listaConocimientos');
    if (contenedor) {
        let listaHTML = '<ul>';
        habilidades.forEach(habilidad => { listaHTML += `<li>${habilidad}</li>`; });
        listaHTML += '</ul>';
        contenedor.innerHTML = listaHTML;
    }
}

// --- B. Contenido "Sobre mí" ---
const parrafosSobreMi = [
    "Hola soy Santino, me dicen Santi. Soy muy responsable, me gustan los gatos y la jardinería (guiño guiño 😉😉 jaja, es broma).",
    "También soy bastante chistoso y me relaciono mucho con la tecnología.",
    "Podría ser útil para eso, bro. ¡Tenganme en cuenta porque tengo estudios verificados profesionales!"
];
function cargarSobreMi() {
    const contenedor = document.getElementById('contenidoSobreMi');
    if (contenedor) {
        let contenidoHTML = '';
        parrafosSobreMi.forEach(parrafo => { contenidoHTML += `<p>${parrafo}</p>`; });
        contenedor.innerHTML = contenidoHTML;
    }
}

// --- C. Contenido "Contacto" ---
const infoContacto = [
    "✉️ eldestripanoobs777@gmail.com",
    "📞 1186549368 (Móvil)",
    "📱 15-4154848743 (Alternativo)"
];
function cargarContacto() {
    const contenedor = document.getElementById('listaContacto');
    if (contenedor) {
        let listaHTML = '<ul>';
        infoContacto.forEach(item => { listaHTML += `<li>${item}</li>`; });
        listaHTML += '</ul>';
        contenedor.innerHTML = listaHTML;
    }
}
// Efecto: mover suavemente el formulario al hacer scroll general
window.addEventListener('scroll', () => {
  const form = document.querySelector('.formulario-contenedor:not(.oculto)');
  if (form) {
    const scrollY = window.scrollY * 0.2; // ajustá la intensidad
    form.style.transform = `translateY(calc(-50% + ${scrollY}px))`;
  }
});


// ===========================================
// EJECUCIÓN INICIAL DE CARGA DE CONTENIDO
// ===========================================
document.addEventListener('DOMContentLoaded', () => {
    cargarConocimientos();
    cargarSobreMi();
    cargarContacto();
});