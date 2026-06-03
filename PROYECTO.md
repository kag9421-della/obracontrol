# ObraControl - App Móvil de Gestión de Obra AEC

Aplicación móvil moderna para gestión de proyectos de construcción en México, diseñada específicamente para la industria AEC (Arquitectura, Ingeniería y Construcción).

## 🎯 Objetivo

Resolver problemas reales de obra con una experiencia nativa móvil, limpia, rápida y visual, diseñada para usarse en campo desde celular.

## 👥 Usuarios

- Supervisores de obra
- Residentes
- Gerencia de proyectos
- Coordinadores
- Clientes (vista simplificada)
- Personal administrativo

## 🏗️ Arquitectura de la App

### Pantallas Principales

1. **Dashboard (Panel de Control)**
   - Métricas clave del proyecto
   - Avance general, personal en sitio, alertas activas
   - Actividad reciente
   - Alertas y notificaciones
   - Acciones rápidas

2. **Reportes Diarios**
   - Clima y condiciones
   - Personal presente/ausente
   - Actividades del día con progreso
   - Materiales recibidos/pendientes
   - Incidentes y observaciones
   - Evidencia fotográfica

3. **Control de Avances**
   - Progreso general del proyecto
   - Fases principales (Cimentación, Estructura, Instalaciones, Acabados)
   - Desglose por subtareas
   - Línea de tiempo visual
   - Indicadores de estado

4. **Evidencia Fotográfica**
   - Galería organizada por categorías
   - Filtros: Avance, Incidentes, Materiales, Seguridad
   - Metadata: ubicación, fecha, hora, usuario
   - Vista detallada con opciones de compartir/descargar

5. **Minutas y Pendientes**
   - Historial de reuniones
   - Acuerdos y action items
   - Seguimiento de pendientes por responsable
   - Estados: Pendiente, En Proceso, Completado
   - Fechas de vencimiento

6. **Control de Maquinaria**
   - Inventario de equipo
   - Estado: Activo, Mantenimiento, Inactivo
   - Ubicación actual y operador
   - Horas de uso
   - Nivel de combustible
   - Alertas de mantenimiento
   - Registro de combustible

7. **Vista de Cliente**
   - Resumen ejecutivo simplificado
   - Avance general destacado
   - Etapas del proyecto
   - Actualizaciones recientes
   - Acceso a evidencia fotográfica
   - Sin jerga técnica

8. **Alertas e Incidencias**
   - Alertas críticas y advertencias
   - Clasificación por tipo y severidad
   - Asignación de responsables
   - Seguimiento hasta resolución
   - Historial de alertas resueltas

9. **Bitácora de Obra**
   - Timeline cronológico de eventos
   - Todos los tipos de actividades
   - Agrupado por fecha
   - Búsqueda y filtros
   - Historial completo

10. **Documentos**
    - Organización por carpetas
    - Planos, especificaciones, permisos, reportes
    - Búsqueda rápida
    - Documentos recientes
    - Área de carga de archivos

## 🎨 Diseño y UX

### Principios de Diseño

- **Mobile-Native**: Diseño 100% móvil con interacciones táctiles nativas
- **Minimalista**: Sin saturación visual, solo información relevante
- **Visual**: Uso de iconos, colores y jerarquía clara
- **Rápido**: Acceso inmediato a funciones principales con gestos
- **Intuitivo**: Navegación simple con bottom tabs y headers nativos
- **Touch-Optimized**: Todos los elementos diseñados para interacción táctil

### Paleta de Colores

- **Primary (Azul)**: `#2563EB` - Acciones principales, navegación activa
- **Success (Verde)**: `#16A34A` - Completado, aprobado, positivo
- **Warning (Amarillo)**: `#F59E0B` - Advertencias, atención requerida
- **Destructive (Rojo)**: `#DC2626` - Crítico, urgente, errores
- **Neutrales**: Grises arquitectónicos para estructura y texto
- **Fondo**: `#FAFAFA` - Limpio y luminoso

### Tipografía

- Sistema de fuentes nativas (San Francisco en iOS, Roboto en Android)
- Jerarquía clara: h1, h2, h3, h4
- Peso medio (500) para títulos
- Peso normal (400) para texto

### Componentes

- **Cards**: Contenedores con borde sutil
- **Badges**: Estados visuales (Completado, En Proceso, Pendiente)
- **Progress Bars**: Visualización de avances
- **Timeline**: Línea de tiempo con iconos
- **Stats Cards**: Métricas visuales
- **Buttons**: Primary, Secondary, Outline
- **Navigation**: Bottom nav móvil, Sidebar desktop

## 📱 Navegación

### Bottom Navigation (Tab Bar Móvil)

5 accesos principales con botón de acción central:
1. **Inicio** - Dashboard principal
2. **Reportes** - Reportes diarios
3. **+ (Acción)** - Botón flotante para crear nuevo contenido
4. **Fotos** - Galería de evidencia fotográfica
5. **Más** - Menú con todas las opciones adicionales

### Características Móviles

- Headers nativos con botones de acción
- Bottom sheet para acciones rápidas
- Navegación por gestos
- Safe areas para iOS
- Active states en lugar de hover
- Pull-to-refresh donde aplica
- Transiciones suaves entre pantallas

## 🛠️ Stack Técnico

- **React 18** - Framework UI
- **TypeScript** - Type safety
- **React Router DOM** - Navegación
- **Tailwind CSS v4** - Estilos
- **Lucide React** - Iconos
- **Vite** - Build tool

## 📂 Estructura de Carpetas

```
src/
├── app/
│   ├── App.tsx                    # Router principal
│   └── components/
│       ├── Navigation.tsx         # Navegación móvil y desktop
│       ├── Dashboard.tsx          # Panel de control
│       ├── DailyReport.tsx        # Reportes diarios
│       ├── ProgressTracking.tsx   # Control de avances
│       ├── PhotoEvidence.tsx      # Evidencia fotográfica
│       ├── Minutes.tsx            # Minutas y pendientes
│       ├── Equipment.tsx          # Control de maquinaria
│       ├── ClientView.tsx         # Vista de cliente
│       ├── Alerts.tsx             # Alertas e incidencias
│       ├── Timeline.tsx           # Bitácora de obra
│       └── Documents.tsx          # Documentos
└── styles/
    ├── theme.css                  # Variables de color y tema
    └── fonts.css                  # Importación de fuentes
```

## 🚀 Próximas Mejoras Sugeridas

1. **Autenticación**: Login con roles (supervisor, residente, cliente)
2. **Offline Mode**: Funcionalidad sin conexión
3. **Notificaciones Push**: Alertas en tiempo real
4. **Integración con Cámara**: Captura directa de fotos
5. **Geolocalización**: Ubicación automática en fotos y reportes
6. **Exportar PDF**: Reportes y minutas en PDF
7. **Dashboard Analytics**: Gráficas avanzadas de progreso
8. **Integración BIM**: Viewer de modelos 3D
9. **Gestión de RFIs**: Request for Information
10. **QR Codes**: Para equipos y materiales

## 💡 Características Clave

- ✅ Diseño nativo móvil (iOS/Android)
- ✅ Interacciones táctiles optimizadas
- ✅ Bottom navigation con botón de acción central
- ✅ Headers móviles nativos
- ✅ Jerarquía visual clara
- ✅ Información densa pero organizada
- ✅ Estados activos y transiciones suaves
- ✅ Safe areas para notch/home indicator
- ✅ Sin complejidad innecesaria
- ✅ Enfoque en problemas reales de obra

## 🎯 Diferenciadores vs. Software Tradicional

| Tradicional | ObraControl |
|------------|-------------|
| Complejo y saturado | Simple y enfocado |
| Desktop o web responsive | Nativo móvil desde el diseño |
| Curva de aprendizaje alta | Intuitivo desde el primer uso |
| Muchos módulos | Solo lo esencial |
| Estética corporativa antigua | Diseño móvil moderno |
| Lento y pesado | Rápido, ligero y táctil |
| Hover states y clicks | Active states y gestos |

---

**Desarrollado para la industria AEC en México** 🇲🇽
