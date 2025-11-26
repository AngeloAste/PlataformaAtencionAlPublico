# Plataforma de Atención al Público

Sistema integral de agendamiento y gestión de atención ciudadana para la Municipalidad de Las Condes.

## Descripción

Plataforma web completa que digitaliza la experiencia de atención municipal, incluyendo agendamiento de citas, gestión de filas, emisión de tickets y monitoreo en tiempo real de las atenciones.

## Funcionalidades Principales

### 1. Agendamiento Web
Portal web para que los ciudadanos puedan:
- Reservar citas de atención desde cualquier lugar
- Seleccionar servicios y horarios disponibles
- Recibir confirmaciones y recordatorios automáticos

### 2. Tótem de Autoatención
Kiosco digital para:
- Emisión de tickets de atención presencial
- Autoservicio para gestión de turnos
- Interfaz táctil intuitiva

### 3. Visor de Llamados
Sistema de pantallas para:
- Visualización de turnos en tiempo real
- Notificaciones visuales y sonoras
- Información de boxes de atención

### 4. Dashboard Administrativo
Panel de control con:
- Métricas y estadísticas de atención
- Monitoreo de tiempos de espera
- Gestión de citas y servicios
- Reportes y analíticas

## Tecnologías Utilizadas

- **React** - Framework de interfaz de usuario
- **TypeScript** - Tipado estático de JavaScript
- **Vite** - Build tool y servidor de desarrollo
- **shadcn/ui** - Componentes de UI accesibles y personalizables
- **Tailwind CSS** - Framework de estilos CSS
- **React Router** - Navegación entre páginas
- **Lucide React** - Iconografía

## Requisitos Previos

- Node.js (v16 o superior)
- npm o yarn

## Instalación

```bash
# Clonar el repositorio
git clone <URL_DEL_REPOSITORIO>

# Navegar al directorio del proyecto
cd PlataformaAtencionAlPublico

# Instalar dependencias
npm install

# Iniciar servidor de desarrollo
npm run dev
```

## Scripts Disponibles

```bash
# Desarrollo
npm run dev

# Compilar para producción
npm run build

# Compilar en modo desarrollo
npm run build:dev

# Vista previa de la compilación
npm run preview

# Ejecutar linter
npm run lint
```

## Estructura del Proyecto

```
src/
├── assets/          # Recursos estáticos (imágenes, logos)
├── components/      # Componentes reutilizables
│   └── ui/         # Componentes de interfaz base
├── hooks/          # Custom React hooks
├── pages/          # Páginas de la aplicación
│   ├── Index.tsx         # Página principal
│   ├── Agendamiento.tsx  # Módulo de agendamiento
│   ├── Dashboard.tsx     # Panel administrativo
│   ├── Totem.tsx         # Interfaz de tótem
│   └── Visor.tsx         # Pantalla de llamados
└── lib/            # Utilidades y configuraciones
```

## Módulos del Sistema

### Página Principal
Landing page con información general del sistema y acceso a todos los módulos.

### Módulo de Agendamiento
Sistema completo de reserva de citas con:
- Selección de servicios
- Calendario de disponibilidad
- Formulario de datos del ciudadano
- Confirmación y envío de recordatorios

### Panel Administrativo
Dashboard con visualización de:
- Estadísticas en tiempo real
- Métricas de atención
- Gestión de citas programadas
- Reportes de rendimiento

### Tótem de Autoatención
Interfaz optimizada para pantallas táctiles con:
- Navegación simplificada
- Emisión rápida de tickets
- Accesibilidad mejorada

### Visor de Llamados
Pantalla informativa para:
- Mostrar turnos actuales
- Notificaciones visuales
- Información de boxes disponibles

## Cumplimiento Técnico

- Cumplimiento 100% de bases técnicas de licitación
- Accesibilidad nivel AA (WCAG 2.1)
- Diseño responsive y mobile-first
- Interfaz intuitiva y moderna

## 👨‍💻 Autor  
**Angelo Aste**  
Desarrollador Full Stack  
GitHub: https://github.com/AngeloAste
