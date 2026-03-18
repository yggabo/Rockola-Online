# Rockola Online - Retro Jukebox Experience

![Rockola Online Header](assets/header.png)

[![Netlify Status](https://api.netlify.com/api/v1/badges/your-site-id/deploy-status)](https://rockola-online.netlify.app/)
**Visita la demostración en vivo:** [https://rockola-online.netlify.app/](https://rockola-online.netlify.app/)

## Descripción

**Rockola Online** es una aplicación web envolvente que recrea la experiencia de una vellonera (jukebox) clásica de los años 50. Fusionando una estética vintage detallada con tecnología moderna de streaming, este proyecto permite a los usuarios disfrutar de música real clasificada por géneros a través de una interfaz interactiva y visualmente impactante.

Diseñada con un enfoque en la experiencia de usuario (UX) y el diseño visual avanzado, la Rockola no solo reproduce música, sino que transporta al usuario a la era dorada del Rock & Roll mediante animaciones, luces de neón y una estructura cromada digital.

---

## Características Principales

- **Estética Retro Premium:** Diseño inspirado en las jukeboxes clásicas, con arcos de neón, tubos laterales brillantes y texturas metálicas.
- **Streaming en Tiempo Real:** Integración directa con la API de Jamendo para obtener canciones reales de alta calidad.
- **Filtrado por Géneros:** Acceso instantáneo a categorías como Rock, Pop, Metal y Electrónica.
- **Playlist Dinámica:** Generación automática de listas de reproducción de las 10 canciones más populares del género seleccionado.
- **Auto-Siguiente:** Transición fluida entre pistas al terminar la canción actual.
- **Feedback Visual:** Pantalla digital que muestra el estado de la carga y el género seleccionado, además de resaltar la canción activa en la lista.

---

## Tecnologías Utilizadas

Para este proyecto se ha optado por un desarrollo Vanilla (Sencillo pero potente), maximizando el rendimiento sin dependencias externas pesadas:

- **HTML5:** Estructura semántica para una base sólida.
- **CSS3 Avanzado:** 
  - **Flexbox** para el layout estructural.
  - **Custom Properties (Variables)** para la gestión de la paleta de colores del neón.
  - **Animaciones Keyframes** para los efectos de pulsación y brillo.
  - **Pseudo-elementos** para crear las formas geométricas de la jukebox.
- **JavaScript (ES6+):**
  - **Fetch API** para la comunicación asíncrona con el backend de Jamendo.
  - **DOM Manipulation** para actualizar la playlist y los estados en tiempo real.
  - **Event Listeners** para el control de la reproducción y la interactividad.

---

## Estructura del Proyecto

```bash
Rockola-Online/
├── assets/
│   ├── header.png    # Imagen de cabecera del README
│   ├── script.js     # Lógica de la aplicación y consumo de API
│   └── style.css     # Estilos detallados y diseño retro
├── index.html        # Estructura principal de la jukebox
└── README.md         # Documentación del proyecto
```

---

## Instalación y Uso

No requiere compilación ni servidores complejos. Puedes ejecutarlo localmente siguiendo estos pasos:

1. **Clona el repositorio:**
   ```bash
   git clone https://github.com/tu-usuario/Rockola-Online.git
   ```
2. **Navega al directorio:**
   ```bash
   cd Rockola-Online
   ```
3. **Abre el archivo index.html** en tu navegador preferido o utiliza una extensión como Live Server en VS Code para la mejor experiencia.

---

## Integración de la API

La aplicación utiliza la Jamendo Music API v3.0. 

- **Endpoint:** https://api.jamendo.com/v3.0/tracks/
- **Parámetros:** 
  - `client_id`: Identificador único de aplicación.
  - `limit`: Ajustado por defecto a 10 canciones.
  - `tags`: Filtro dinámico según el botón de género presionado.

---

## Personalización

Si deseas ajustar los colores de la Rockola, puedes modificar las variables en la raíz de assets/style.css:

```css
:root {
    --tube-pink: #ff0055;
    --tube-orange: #ffaa00;
    --arch-blue: #00ccff;
    /* ... más colores ... */
}
```

---

## Roadmap de Próximas Mejoras

- [ ] **Búsqueda Personalizada:** Permitir buscar artistas o canciones específicas.
- [ ] **Efectos de Sonido:** Añadir el sonido de la aguja al iniciar una canción para mayor realismo.
- [ ] **Modo Disco:** Animaciones de luces sincronizadas con el ritmo de la música.
- [ ] **Persistencia:** Guardar una lista de canciones favoritas en el almacenamiento local.

---

## Licencia

Este proyecto está bajo la licencia MIT. Siéntete libre de usarlo, modificarlo y compartirlo.

---

<p align="center">
  <b>¡Que el rock nunca muera y la música nunca deje de sonar!</b>
</p>
