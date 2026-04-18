
# Plataforma de Educación Ambiental — Landing Page

## Estilo visual
- **Naturaleza vibrante**: paleta de verdes (bosque, lima), azules (cielo, océano) y tonos tierra cálidos.
- Degradados orgánicos suaves en fondos, tarjetas con esquinas redondeadas y sombras suaves.
- Tipografía amigable y legible para todas las edades.
- Animaciones de entrada al hacer scroll (fade-in, slide-up), hover scale en tarjetas y transiciones suaves entre secciones.

## Estructura — 3 secciones en una sola página

### 1. Bienvenida (Hero)
- Título principal e imagen/ilustración ambiental de fondo con degradado.
- Breve descripción del propósito de la plataforma (educar sobre cambio climático, deforestación y energía renovable).
- Botón CTA "Explorar contenido" con scroll suave a la siguiente sección.
- Animación de entrada al cargar.

### 2. Contenido educativo (8 contenedores horizontales)
- Grid responsive (2 columnas en desktop, 1 en móvil) con 8 tarjetas en formato horizontal (16:9).
- **4 videos** con reproductor embebido (YouTube placeholder con audio), 1 por tarjeta — temas mezclados entre los 3 ejes.
- **4 infografías** como imágenes placeholder horizontales con título y descripción corta.
- Etiqueta de categoría visible (Cambio Climático / Deforestación / Energía Renovable) con color distintivo.
- Animación de entrada escalonada al hacer scroll y hover scale.

### 3. Quizzes (con info breve + 3 contenedores)
- Texto introductorio breve sobre la importancia de evaluar lo aprendido.
- 3 tarjetas pequeñas, una por tema, cada una con icono, título y botón "Iniciar quiz".
- Al hacer clic se abre un **modal interactivo** con:
  - Preguntas de opción múltiple (4–5 por quiz).
  - Retroalimentación inmediata por pregunta.
  - Pantalla final con puntaje, mensaje motivacional y opción de reintentar.

## Componentes a crear
- `Hero` — sección de bienvenida.
- `ContentSection` + `ContentCard` — grid de 8 contenedores (video/infografía).
- `QuizzesSection` + `QuizCard` — 3 tarjetas de quiz.
- `QuizModal` — modal con lógica de preguntas, puntaje y retroalimentación.
- `Navbar` simple con anclas a las 3 secciones.
- `Footer` minimalista.

## Datos
- Array de 8 ítems de contenido (tipo, título, descripción, categoría, URL).
- Array de 3 quizzes con sus preguntas, opciones y respuestas correctas (contenido educativo real placeholder sobre los 3 temas).

## Sistema de diseño
- Tokens HSL en `index.css` con paleta verde/azul/tierra.
- Configuración de animaciones (fade-in, slide-up, scale-in) en `tailwind.config.ts`.
- Todo responsive y accesible.
