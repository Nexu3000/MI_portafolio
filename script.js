document.addEventListener('DOMContentLoaded', () => {
  // 1. Año dinámico en el footer
  const yearEl = document.getElementById('year');
  if (yearEl) {
    yearEl.textContent = new Date().getFullYear();
  }

// 2. Alternar Modo Claro / Oscuro (Modo oscuro por defecto)
  const themeToggle = document.getElementById('themeToggle');
  const savedTheme = localStorage.getItem('theme');

  if (savedTheme === 'light') {
    document.body.classList.remove('dark-mode');
    if (themeToggle) themeToggle.textContent = '🌙';
  } else {
    document.body.classList.add('dark-mode');
    if (themeToggle) themeToggle.textContent = '☀️';
  }

  if (themeToggle) {
    themeToggle.addEventListener('click', () => {
      document.body.classList.toggle('dark-mode');
      const isDark = document.body.classList.contains('dark-mode');
      themeToggle.textContent = isDark ? '☀️' : '🌙';
      localStorage.setItem('theme', isDark ? 'dark' : 'light');
    });
  }

  // 3. Menú móvil desplegable
  const menuToggle = document.getElementById('menuToggle');
  const navLinks = document.getElementById('navLinks');

  if (menuToggle && navLinks) {
    menuToggle.addEventListener('click', () => {
      navLinks.classList.toggle('active');
    });

    navLinks.querySelectorAll('a').forEach(link => {
      link.addEventListener('click', () => {
        navLinks.classList.remove('active');
      });
    });
  }

  // 4. Filtro de proyectos por categoría
  const filterButtons = document.querySelectorAll('.filter-btn');
  const projectCards = document.querySelectorAll('.project-card');

  filterButtons.forEach(button => {
    button.addEventListener('click', () => {
      filterButtons.forEach(btn => btn.classList.remove('active'));
      button.classList.add('active');

      const filterValue = button.getAttribute('data-filter');

      projectCards.forEach(card => {
        const category = card.getAttribute('data-category');
        if (filterValue === 'todos' || filterValue === category) {
          card.classList.remove('hide');
        } else {
          card.classList.add('hide');
        }
      });
    });
  });

  // 5. Validación del formulario de contacto
  const contactForm = document.getElementById('contactForm');
  const feedback = document.getElementById('formFeedback');

  if (contactForm && feedback) {
    contactForm.addEventListener('submit', (e) => {
      e.preventDefault();

      const nombre = document.getElementById('nombre').value.trim();
      const email = document.getElementById('email').value.trim();
      const mensaje = document.getElementById('mensaje').value.trim();

      if (!nombre || !email || !mensaje) {
        feedback.textContent = 'Por favor, completa todos los campos.';
        feedback.style.color = '#ef4444';
        return;
      }

      if (!email.includes('@') || !email.includes('.')) {
        feedback.textContent = 'Ingresa un correo electrónico válido.';
        feedback.style.color = '#ef4444';
        return;
      }

      feedback.textContent = `¡Gracias ${nombre}! Tu mensaje ha sido enviado correctamente.`;
      feedback.style.color = '#10b981';
      contactForm.reset();
    });
  }

  // 6. Modal interno para Ver Proyecto y Repositorio
  const proyectosData = {
    sapo: {
      titulo: 'El sapo y El taco',
      proyectoHTML: `
        <p>Juego arcade en 2D desarrollado en Scratch. El objetivo es recolectar la mayor cantidad de puntos antes de que se agote el temporizador.</p>
        <img src="img/principio.jpeg" alt="El sapo y El taco" class="modal-media">
        <p><strong>Controles:</strong> Teclas de dirección para moverse y esquivar obstáculos.</p>
        <div class="modal-actions">
          <a href="https://scratch.mit.edu/projects/1208672677/" target="_blank" rel="noopener noreferrer" class="btn btn-primary">Jugar en Scratch</a>
        </div>
      `,
      repoHTML: `
        <p><strong>Estructura y lógica en Scratch:</strong></p>
        <div class="code-box">📂 El-sapo-y-El-taco/
├── 🐸 Sprite_Sapo (Movimiento X/Y y colisiones)
├── 🌮 Sprite_Taco (Aparición aleatoria y suma de puntos)
└── ⏱️ Sistema_Tiempo (Cuenta regresiva y pantalla Game Over)</div>
        <p><strong>Mecánicas implementadas:</strong> Detección de colisiones, variables globales de puntaje y temporizador.</p>
        <div class="modal-actions">
          <a href="https://scratch.mit.edu/projects/1208672677/editor/" target="_blank" rel="noopener noreferrer" class="btn btn-outline">Ver bloques por dentro</a>
        </div>
      `
    },
aventura: {
      titulo: 'Una aventura genérica',
      proyectoHTML: `
        <p>Proyecto 2D desarrollado en RPG Maker MZ enfocado en el diseño de mapas, eventos condicionales y progresión clásica.</p>
        <img src="img/titulo.jpeg" alt="Una aventura genérica" class="modal-media">
        <p><strong>Características:</strong> Exploración de escenarios, diálogos con NPCs y sistema de combate por turnos.</p>
        <div class="modal-actions">
          <a href="https://drive.google.com/drive/folders/1nXKvFbfjQO7nGpmp4oDDqry7APxvBAIV?usp=drive_link" target="_blank" rel="noopener noreferrer" class="btn btn-primary">Descargar / Ver en Google Drive</a>
        </div>
      `,
      repoHTML: `
        <p><strong>Estructura del proyecto en RPG Maker MZ:</strong></p>
        <div class="code-box">📂 Una-aventura-generica/
├── 📁 data/ (Base de datos de actores, enemigos y mapas JSON)
├── 📁 img/ (Tilesets, sprites de personajes y battlers)
├── 📁 js/ (Plugins y motor central)
└── 📄 game.rmmzproject</div>
        <p><strong>Aspectos técnicos:</strong> Uso de interruptores locales, variables de evento para misiones y balance de estadísticas.</p>
        <div class="modal-actions">
          <a href="https://drive.google.com/drive/folders/1nXKvFbfjQO7nGpmp4oDDqry7APxvBAIV?usp=drive_link" target="_blank" rel="noopener noreferrer" class="btn btn-outline">Abrir carpeta del proyecto</a>
        </div>
      `
    },
supervivencia: {
      titulo: 'Juego de supervivencia',
      proyectoHTML: `
        <p>Prototipo 3D desarrollado en Godot 4 con oleadas progresivas de enemigos, disparo y sistema de puntuación.</p>
        <img src="img/juego zombie.jpeg" alt="Juego de supervivencia" class="modal-media">
        <p><strong>Requisitos:</strong> Windows 10/11. Descarga el archivo desde Google Drive y ejecuta el .exe.</p>
        <div class="modal-actions">
          <a href="https://drive.google.com/drive/folders/1PtLisCwpWc11k6tqabIibnmGtLnQVXRz?usp=drive_link" target="_blank" rel="noopener noreferrer" class="btn btn-primary">Descargar Juego (.exe en Drive)</a>
        </div>
      `,
      repoHTML: `
        <p><strong>Arquitectura del proyecto en Godot 4 (GDScript):</strong></p>
        <div class="code-box">📂 Trabajo-Godot/
├── 📁 scenes/
│   ├── main.tscn (Escena principal y spawner de oleadas)
│   ├── player.tscn (Controlador del jugador)
│   └── enemy.tscn (IA básica de persecución)
├── 📁 scripts/
│   ├── player.gd
│   ├── enemy.gd
│   └── score_manager.gd
└── 📄 project.godot</div>
        <div class="modal-actions">
          <a href="https://github.com/Nexu3000/Trabajo-Godot/tree/main" target="_blank" rel="noopener noreferrer" class="btn btn-primary">Ver Código en GitHub</a>
        </div>
      `
    }
  };

  const modal = document.getElementById('projectModal');
  const modalBody = document.getElementById('modalBody');
  const closeModal = document.getElementById('closeModal');

  if (modal && modalBody && closeModal) {
    document.querySelectorAll('.link-btn').forEach(btn => {
      btn.addEventListener('click', () => {
        const key = btn.getAttribute('data-project');
        const type = btn.getAttribute('data-type');
        const item = proyectosData[key];

        if (!item) return;

        const subtitulo = type === 'proyecto' ? 'Vista del Proyecto' : 'Detalles del Repositorio';
        const contenido = type === 'proyecto' ? item.proyectoHTML : item.repoHTML;

        modalBody.innerHTML = `
          <span class="badge">${subtitulo}</span>
          <h3>${item.titulo}</h3>
          ${contenido}
        `;
        modal.classList.add('active');
      });
    });

    function cerrarModal() {
      modal.classList.remove('active');
      modalBody.innerHTML = '';
    }

    closeModal.addEventListener('click', cerrarModal);
    modal.addEventListener('click', (e) => {
      if (e.target === modal) cerrarModal();
    });
    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape' && modal.classList.contains('active')) {
        cerrarModal();
      }
    });
  }
});