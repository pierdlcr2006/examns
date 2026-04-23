# 🧠 SKILLS.md — AI E-learning Exam Design System (React + Vite)

## 🎯 Objetivo
Arquitectura de software y sistema de diseño para transformar el "Empower Placement Test" en una aplicación web moderna (SPA) de alto rendimiento, optimizada para aprendizaje adaptativo.

---

## 🛠️ 1. TECH STACK (Vite Ready)
* **Core:** React 18+ (Vite)
* **Styling:** Tailwind CSS (Arquitectura basada en utilidades).
* **Icons:** Lucide-react.
* **State:** Zustand o Context API (Persistencia de respuestas y temporizador).

---

## 🧩 2. MAPPING DE COMPONENTES (Mockups Fieles)
El sistema debe instanciar componentes basados en las secciones del PDF original:

### 2.1 `NoticeQuestion.jsx` (Partes 1 y 3)
* **Visual:** Renderiza la imagen del aviso (ej: "Reception", "Air Travel") en un contenedor con fondo `#F3F4F6`.
* **Layout:** Flexbox horizontal en escritorio, vertical en móvil.
* **Interacción:** Botones de opción A, B, C con hover y focus claro.

### 2.2 `ReadingSection.jsx` (Partes 2 y 5)
* **Visual:** Layout de doble panel (Split View).
* **Panel Izquierdo:** Texto de lectura (ej: "Surfing") con `sticky top-20` y scroll independiente.
* **Panel Derecho:** Lista de preguntas relacionadas.

### 2.3 `ClozeTest.jsx` (Partes 4 y 6)
* **Visual:** Texto con espacios numerados `(17)...`.
* **Interacción:** Al hacer clic en el número, se resalta la fila de opciones correspondiente en una cuadrícula de botones compacta.

---

## 🎨 3. UI/UX & AUTO LAYOUT (Tailwind)
* **Contenedor Global:** `max-w-5xl mx-auto p-4 md:p-10`.
* **Question Card:** `bg-white border border-gray-200 rounded-2xl shadow-sm p-6 mb-6 flex flex-col gap-6`.
* **Botón de Opción:** * `Default`: `border-gray-200 hover:border-blue-400 hover:bg-blue-50`.
    * `Selected`: `border-blue-600 bg-blue-50 ring-2 ring-blue-600 ring-offset-1`.
* **Tipografía:** Inter o system-ui. Títulos en `font-bold`, lectura en `leading-relaxed`.

---

## ⚡ 4. LÓGICA DE NEGOCIO
* [cite_start]**Timer:** 30 minutos. Si llega a cero, el examen se envía automáticamente.
* [cite_start]**Progress Bar:** Calcula `(preguntas_respondidas / 40) * 100`.
* **Data Model:** Cada pregunta debe tener `id`, `part`, `type`, `image_url` (si aplica), `options` y `correct_answer`.

---

## 📱 5. RESPONSIVE STRATEGY
* **Mobile First:** En smartphones, el texto de lectura se colapsa en un acordeón para priorizar las preguntas.
* **Touch Targets:** Botones de opción de mínimo `48px` de altura para facilidad táctil.