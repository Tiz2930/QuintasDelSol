# ☀️ Quintas del Sol — Landing Page Oficial

Sitio web oficial de **Quintas del Sol**, una landing page moderna, rápida y responsiva diseñada para presentar toda la información sobre las quintas, comodidades, tarifas, ubicación y consultas frecuentes en un solo lugar.

🌐 **Sitio web:** <https://quintasdelsol.vercel.app/>

## 📋 Tabla de Contenidos

* [Descripción del Proyecto](#-descripción-del-proyecto)
* [Secciones de la Landing Page](#-secciones-de-la-landing-page)
* [Tecnologías Utilizadas](#-tecnologías-utilizadas)
* [Estructura del Proyecto](#-estructura-del-proyecto)
* [Instalación y Uso Local](#-instalación-y-uso-local)
* [Despliegue](#-despliegue)

## 📖 Descripción del Proyecto

**Quintas del Sol** es una aplicación web de página única (Single Page Application) orientada a brindar una experiencia visual atractiva, intuitiva y de carga ultrarrápida para los visitantes interesados en conocer y alquilar las quintas. Está completamente optimizada para dispositivos móviles, tablets y computadoras de escritorio.

## 🧩 Secciones de la Landing Page

La estructura del sitio está organizada en las siguientes secciones principales:

1. **Hero:** Portada principal de alto impacto visual con presentación de la marca y llamadas a la acción directas.
2. **Quintas:** Exhibición detallada de las quintas disponibles, características y galería visual.
3. **Comodidades:** Listado de servicios, equipamiento y amenities incluidos para los huéspedes.
4. **Precios:** Información clara sobre tarifas, modalidades y opciones disponibles.
5. **Ubicación:** Mapa interactivo e indicaciones de acceso al predio.
6. **Preguntas Frecuentes (FAQ):** Respuestas rápidas a las dudas más habituales sobre reservas, horarios y normas del lugar.
7. **Footer:** Información de contacto directo, enlaces de navegación rápida y redes sociales.

## 🛠️ Tecnologías Utilizadas

* **HTML5:** Estructura semántica base de la aplicación web.
* **CSS3:** Estilos personalizados complementarios, diseño y animaciones.
* **JavaScript (ES6+):** Lógica de interactividad y funcionalidad dinámica.
* [**React**](https://react.dev/)**:** Biblioteca principal para la construcción de la interfaz basada en componentes.
* [**Tailwind CSS**](https://tailwindcss.com/)**:** Framework de utilidades CSS para un diseño responsivo y consistente.
* [**Vite**](https://vitejs.dev/)**:** Herramienta de compilación y servidor de desarrollo ultrarrápido.
* [**Vercel**](https://vercel.com/)**:** Plataforma de alojamiento y despliegue continuo en producción.

## 📂 Estructura del Proyecto

```
quintas-del-sol/
├── public/                 # Archivos estáticos (imágenes, íconos, favicon)
├── src/
│   ├── assets/             # Recursos multimedia y gráficos
│   ├── components/         # Componentes de cada sección (Hero, Quintas, Comodidades, Precios, Ubicacion, Preguntas, Footer)
│   ├── App.jsx             # Componente principal que integra la landing page
│   ├── index.css           # Directivas de Tailwind CSS y estilos globales
│   └── main.jsx            # Punto de entrada de la aplicación
├── index.html              # Plantilla HTML principal
├── package.json            # Dependencias y scripts del proyecto
├── tailwind.config.js      # Configuración de Tailwind CSS
├── vite.config.js          # Configuración de Vite
└── README.md               # Documentación del proyecto
```

## 🚀 Instalación y Uso Local

Para clonar y correr el proyecto en un entorno local:

1. **Clonar el repositorio:**

   ```bash
   git clone https://github.com/tu-usuario/quintas-del-sol.git
   cd quintas-del-sol
   ```

2. **Instalar las dependencias:**

   ```bash
   npm install
   ```

3. **Iniciar el servidor de desarrollo:**

   ```bash
   npm run dev
   ```

4. **Abrir en el navegador:**
   Ingresa a `http://localhost:5173`.

## 📦 Despliegue

El sitio se encuentra publicado y alojado en **Vercel** con despliegue continuo (CI/CD). Cada actualización en la rama principal (`main`) actualiza automáticamente el sitio en producción: [quintasdelsol.vercel.app](https://quintasdelsol.vercel.app/).

Para generar los archivos estáticos de producción de forma manual:

```bash
npm run build
```