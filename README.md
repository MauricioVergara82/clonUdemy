# 🎓 Udemy Clone - Plataforma de Cursos Online

Un clon moderno de la plataforma Udemy desarrollado con **SASS**, **Gulp** y **Bootstrap 5**, con efectos CSS avanzados y animaciones interactivas.

## 🚀 Características

- ✨ **Efectos CSS modernos** con transiciones suaves
- 📱 **Diseño completamente responsivo**
- 🎨 **Animaciones interactivas** en hover y focus
- ⚡ **Sistema de build optimizado** con Gulp
- 🎯 **Arquitectura SCSS modular**
- 🔧 **Bootstrap 5** personalizado

## 🛠️ Tecnologías Utilizadas

- **HTML5** - Estructura semántica
- **SCSS/SASS** - Preprocesador CSS
- **Bootstrap 5** - Framework CSS
- **Gulp** - Automatización de tareas
- **JavaScript** - Interactividad (Bootstrap JS)

## 📁 Estructura del Proyecto

```
udemy-clone/
├── src/
│   ├── scss/
│   │   ├── ui/
│   │   │   ├── _header.scss
│   │   │   ├── _cursos.scss
│   │   │   ├── _descuentos.scss
│   │   │   ├── _logos.scss
│   │   │   └── _index.scss
│   │   ├── _custom.scss
│   │   └── app.scss
│   └── img/
├── build/
│   ├── css/
│   └── img/
├── capturas-evidencias/
├── node_modules/
├── index.html
├── gulpfile.js
├── package.json
├── test-efectos.html
├── estilos-consolidados.scss
└── INSTRUCCIONES-EFECTOS.md
```

## 🎯 Efectos Implementados

### 🏠 Header
- Elevación suave al hover con sombra
- Transición de 0.3s ease

### 🧭 Navegación  
- Líneas animadas que aparecen al hover
- Estados activos con indicadores visuales
- Transformación translateY(-2px)

### 🎓 Cursos
- Elevación y escala al hover (translateY(-8px) scale(1.02))
- Zoom en imágenes (scale(1.05))
- Cambios de color dinámicos
- Sombras profundas en hover

### 🏢 Logos
- Rotación sutil (rotate(2deg))
- Efectos de filtro (grayscale/saturate)
- Transformaciones combinadas

### 🔘 Botones
- Efecto de brillo deslizante
- Animación pulse al hacer clic
- Elevación con sombra

### 📝 Formularios
- Escala al focus (scale(1.02))
- Resplandor con box-shadow
- Transiciones suaves en bordes

## 🚀 Instalación y Uso

### Prerrequisitos
- Node.js (v14 o superior)
- npm o yarn

### Instalación
```bash
# Clonar el repositorio
git clone [url-del-repositorio]
cd udemy-clone

# Instalar dependencias
npm install
```
### Comandos Disponibles

```bash
# Desarrollo (watch mode)
npm run dev

# Build para producción
npm run produccion

# Compilar CSS únicamente
npx gulp css

# Optimizar imágenes
npx gulp imagenes
```

### Visualización

#### Opción 1: Servidor Local (Recomendado)
```bash
# Con Python
python -m http.server 8000

# Con Node.js
npx serve .

# Abrir en navegador
http://localhost:8000
```

#### Opción 2: Archivo Directo
- Abrir `index.html` directamente en el navegador
- Para efectos completos, usar servidor local

## 📱 Responsive Design

- **Mobile First** approach
- **Breakpoints Bootstrap 5**:
  - sm: 576px+
  - md: 768px+  
  - lg: 992px+
  - xl: 1200px+
  - xxl: 1400px+

## 🎨 Personalización

### Variables SCSS Principales
```scss
// Colores
$negro: #000;
$blanco: #fff;
$morado: #a435f0;
$gris: #f8f9fb;
$gris-oscuro: #6a6f73;
$naranja: #b4690e;

// Tipografía
$fuente-headings: 'Kaisei HarunoUmi', serif;
$fuente-texto: Arial, Helvetica, sans-serif;
```

### Modificar Efectos
Los efectos están en `src/scss/_custom.scss` y archivos individuales en `src/scss/ui/`

## 🧪 Testing de Efectos

Usar `test-efectos.html` para probar efectos específicos:
- Header hover
- Navegación animada
- Cursos interactivos
- Logos con transformaciones
- Botones con efectos
- Formularios responsivos

## 📸 Capturas y Evidencias

Las capturas de pantalla y evidencias del proyecto se almacenan en:
```
capturas-evidencias/
├── desktop/
├── mobile/
├── efectos/
└── comparativas/
```

## 🔧 Configuración de Build

### Gulp Tasks
- `css`: Compilar SCSS a CSS
- `cssbuild`: Minificar y purgar CSS
- `imagenes`: Optimizar imágenes
- `dev`: Watch mode para desarrollo
- `build`: Build completo para producción

### PurgeCSS
El build de producción elimina CSS no utilizado basándose en `index.html`

## 🌟 Características Destacadas

- **Arquitectura modular** con SCSS
- **Efectos CSS avanzados** sin JavaScript
- **Performance optimizada** con PurgeCSS
- **Accesibilidad** considerada en animaciones
- **Cross-browser compatibility**

## 📚 Documentación Adicional

- `INSTRUCCIONES-EFECTOS.md` - Guía completa de efectos
- `estilos-consolidados.scss` - Todos los estilos en un archivo
- `test-efectos.html` - Página de pruebas

## 🤝 Contribución

1. Fork el proyecto
2. Crear rama feature (`git checkout -b feature/nueva-caracteristica`)
3. Commit cambios (`git commit -m 'Agregar nueva característica'`)
4. Push a la rama (`git push origin feature/nueva-caracteristica`)
5. Abrir Pull Request

## 📄 Licencia

Este proyecto está bajo la Licencia ISC - ver el archivo `package.json` para detalles.

## 👨‍💻 Autor

**Mauricio Vergara Miranda**

## 🙏 Agradecimientos

- Bootstrap team por el framework
- Sass team por el preprocesador
- Gulp.js por la automatización
- Udemy por la inspiración del diseño

---

⭐ **¡Dale una estrella si te gustó el proyecto!** ⭐