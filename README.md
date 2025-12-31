# 🎁 Amigo Invisible

Una aplicación web moderna para organizar sorteos de amigo invisible construida con Vue 3 y Tailwind CSS, con envío automático de emails usando EmailJS.

## ✨ Características

- 🎲 **Sorteo automático** con algoritmo que garantiza que nadie se toque a sí mismo
- 📧 **Envío de emails** automático a cada participante con su asignación
- 🎨 **Temas visuales** intercambiables:
  - 🎄 Navidad (rojo y verde con nieve)
  - ☀️ Verano (naranja y amarillo)
  - ❄️ Invierno (azul y cyan)
- 💰 **Configuración de presupuesto** mínimo para los regalos
- 🎭 **Decoraciones flotantes** animadas según el tema
- 📱 **Diseño responsive** para móviles, tablets y desktop
- 🔒 **Secreto garantizado** - cada participante solo conoce a quién le toca regalar

## 🛠️ Tecnologías

- **Vue 3** - Framework progresivo de JavaScript con Composition API
- **Vite** - Build tool ultra rápido
- **Tailwind CSS** - Framework CSS utility-first
- **EmailJS** - Servicio de envío de emails desde el navegador

## 📦 Instalación

```bash
# Clonar el repositorio
git clone https://github.com/francocuervoo/invisible-friend.git

# Entrar al directorio
cd invisible-friend

# Instalar dependencias
npm install

# Iniciar servidor de desarrollo
npm run dev
```

## ⚙️ Configuración de EmailJS

Para habilitar el envío de emails, necesitás configurar EmailJS:

1. Crear una cuenta en [EmailJS](https://www.emailjs.com/)
2. Crear un servicio de email (Gmail, Outlook, etc.)
3. Crear una plantilla de email con las siguientes variables:
   - `{{to_name}}` - Nombre del participante
   - `{{to_email}}` - Email del participante
   - `{{assigned_name}}` - Nombre del amigo invisible asignado
   - `{{budget}}` - Monto mínimo del regalo
   - `{{theme}}` - Tema del sorteo
4. Crear un archivo `.env` en la raíz del proyecto:

```env
VITE_EMAILJS_SERVICE_ID=tu_service_id
VITE_EMAILJS_TEMPLATE_ID=tu_template_id
VITE_EMAILJS_PUBLIC_KEY=tu_public_key
```

## 🚀 Scripts Disponibles

```bash
# Servidor de desarrollo
npm run dev

# Build para producción
npm run build

# Preview del build de producción
npm run preview
```

## 📁 Estructura del Proyecto

```
src/
├── components/           # Componentes Vue
│   ├── BudgetModal.vue      # Modal para configurar presupuesto
│   ├── DrawScreen.vue       # Pantalla de sorteo y envío de emails
│   ├── FloatingDecorations.vue  # Decoraciones animadas
│   ├── Modal.vue            # Componente modal base
│   ├── ParticipantsForm.vue # Formulario de participantes
│   ├── SummaryScreen.vue    # Resumen antes del sorteo
│   ├── ThemeSelector.vue    # Selector de temas
│   └── WelcomeScreen.vue    # Pantalla de bienvenida
├── composables/          # Composables de Vue
│   ├── useDraw.js           # Lógica del sorteo
│   ├── useEmail.js          # Integración con EmailJS
│   ├── useParticipants.js   # Gestión de participantes
│   └── useTheme.js          # Sistema de temas
├── App.vue               # Componente raíz
├── main.js               # Punto de entrada
└── style.css             # Estilos globales con Tailwind
```

## 🎯 Flujo de la Aplicación

1. **Bienvenida** - Pantalla inicial con selección de tema
2. **Participantes** - Agregar nombre y email de cada participante (mínimo 3)
3. **Presupuesto** - Configurar monto mínimo del regalo
4. **Resumen** - Verificar datos antes del sorteo
5. **Sorteo** - Ejecución del algoritmo y envío de emails
6. **Completado** - Confirmación con opción de ver asignaciones

## 🎨 Características de Diseño

- Gradientes modernos y atractivos por tema
- Animaciones suaves y transiciones fluidas
- Tarjetas con glassmorphism (blur y transparencia)
- Emojis temáticos como decoración
- Partículas flotantes animadas
- Estados de carga con indicadores de progreso

## 📝 Licencia

Este proyecto es de código abierto y está disponible bajo la licencia MIT.

## 👤 Autor

**Franco Cuervo**

- GitHub: [@francocuervoo](https://github.com/francocuervoo)
- Email: franco.mbbsi@gmail.com

## 🙏 Agradecimientos

- [EmailJS](https://www.emailjs.com/) por el servicio de envío de emails
- [Tailwind CSS](https://tailwindcss.com/) por el increíble framework de estilos
- La comunidad de Vue.js por las herramientas y documentación

---

⭐ Si te gusta este proyecto, no olvides darle una estrella en GitHub!
