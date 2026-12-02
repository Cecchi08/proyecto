# Visualizador · Automatización inteligente de atención al cliente

Aplicación web local, interactiva y educativa desarrollada en **React + Vite**, pensada para presentar y explicar de forma visual cómo funcionaría un sistema de automatización de atención al cliente por **WhatsApp Business** e **inteligencia artificial** (orquestado con n8n).

> **Importante:** Todos los datos, conversaciones y diagnósticos son **100 % ficticios y simulados**. No requiere conexión a Internet ni realiza integraciones reales con WhatsApp, n8n, bases de datos o APIs externas.

---

## Requisitos previos

- **Node.js** 18 o superior (incluye `npm`).

---

## Cómo ejecutar el proyecto

1. Abrí una terminal en la carpeta `visualizador-whatsapp-ia`:
   ```bash
   cd visualizador-whatsapp-ia
   ```
2. Instalá las dependencias (solo la primera vez):
   ```bash
   npm install
   ```
3. Iniciá el servidor local de desarrollo:
   ```bash
   npm run dev
   ```
4. Abrí en tu navegador la URL local que muestra Vite (por defecto `http://localhost:5173/`).

### Generar versión de producción

```bash
npm run build
```

La compilación optimizada se genera en la carpeta `dist/`. Podés previsualizarla localmente con:

```bash
npm run preview
```

---

## Secciones incluidas

1. **Visión general:** Objetivo del proyecto, comparación *Hoy vs. Lo que se busca*, diagrama interactivo de los 6 componentes principales y principios clave.
2. **Flujo general de información:** Diagrama interactivo de 11 pasos con bifurcación entre *Respuesta automática (8A)* y *Derivación a operador (8B)*, recorrido animado paso a paso, reproducción automática y panel explicativo.
3. **Simulador de conversaciones:** 5 escenarios reales simulados (Consulta sencilla, Problema técnico, Problema de facturación, Reclamo y Consulta ambigua) con burbujas tipo WhatsApp, recorrido interno por nodos, estado de conversación, controles de seguridad, resumen para el operador y bitácora interactiva.
4. **Estados de cada conversación:** Máquina de estados interactiva con 9 estados, 13 transiciones seleccionables, 4 recorridos animados y situaciones especiales.
5. **Seguridad y control de la IA:** Qué puede y qué no debe hacer la IA, validador interactivo de 6 respuestas propuestas contra 6 controles de seguridad, y simulador de toma de control por un operador humano.
6. **Etapas previstas del proyecto:** Línea de tiempo interactiva de 6 etapas desde el relevamiento hasta la implementación gradual.
7. **Glosario para personas no técnicas:** 12 términos explicados con analogías cotidianas, búsqueda instantánea y tarjetas desplegables.
8. **Pendientes y decisiones por definir:** Tablero interactivo con filtros para distinguir claramente qué está *Confirmado*, qué es *Propuesto* y qué está *Pendiente de definir*.

### Controles de presentación

- **Modo simple / Detalle técnico:** Alterná en la barra superior para ocultar o desplegar explicaciones técnicas adicionales.
- **Atajos de teclado:** `←` y `→` para cambiar de sección; `F` para activar o salir de pantalla completa.

---

## Estructura del proyecto

```text
visualizador-whatsapp-ia/
├── index.html                  # Punto de entrada de Vite
├── package.json                # Dependencias y scripts (dev, build, preview)
├── vite.config.js              # Configuración de Vite + React
├── legacy-vanilla/             # Respaldo intacto de los archivos originales
└── src/
    ├── main.jsx                # Montaje de React
    ├── App.jsx                 # Navegación, estado global de modo y atajos
    ├── styles/
    │   ├── variables.css       # Paleta de colores, tipografías y tokens
    │   └── global.css          # Estilos completos y diseño responsive
    ├── data/
    │   ├── icons.jsx           # Iconografía SVG local en JSX
    │   └── projectData.js      # Datos simulados de las 8 secciones
    ├── hooks/
    │   ├── ModeContext.jsx     # Contexto de Modo simple / Detalle técnico
    │   ├── useFullscreen.js    # Gestión de pantalla completa
    │   └── useToast.js         # Notificaciones temporales
    ├── components/
    │   ├── Header/             # Barra superior, progreso y controles
    │   ├── Sidebar/            # Navegación lateral y referencias
    │   ├── Overview/           # Diagrama interactivo de componentes
    │   ├── FlowDiagram/        # Diagrama SVG de flujo y panel de detalle
    │   ├── FlowNode/           # Nodo reutilizable del diagrama de flujo
    │   ├── ConversationSimulator/ # Selector, chat, pipeline y panel explicativo
    │   ├── StateMachine/       # Diagrama de estados y panel de transiciones
    │   ├── SecuritySection/    # Reglas, validador animado y control humano
    │   ├── Timeline/           # Línea de tiempo interactiva
    │   ├── Glossary/           # Buscador y tarjetas del glosario
    │   ├── PendingDecisions/   # Resumen, filtros y tablero de decisiones
    │   └── UI/                 # Icon, Badge, TechBlock, Toast
    └── pages/
        ├── Home.jsx
        ├── Architecture.jsx
        ├── Simulator.jsx
        ├── StateMachinePage.jsx
        ├── Security.jsx
        ├── TimelinePage.jsx
        ├── GlossaryPage.jsx
        └── PendingPage.jsx
```

