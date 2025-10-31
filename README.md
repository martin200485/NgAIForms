# NgAIForms — Formularios Inteligentes con IA Integrada (Angular + Hugging Face)

NgAIForms es una **librería Angular experimental** que combina **Reactive Forms**, **Angular Signals** y **Modelos de IA** para crear formularios adaptativos, 
con **autocompletado inteligente**, **aprendizaje incremental** y **cache local**.
Su objetivo es **mostrar IA embebida en la UX** — no como un chatbot, sino como una **asistente proactiva** que ayuda al usuario a completar formularios empresariales.

## Características principales

-  **Formularios dinámicos:** Los campos se generan a partir de una lista o esquema.
-  **Autocompletado inteligente:** Usa IA (modelo `flan-t5-small` de Hugging Face).
-  **Cache local (IndexedDB / LocalStorage):** Evita repeticiones innecesarias y llamadas redundantes.
-  **Aprendizaje incremental:** Prioriza campos y sugerencias según frecuencia y uso.
-  **Contexto local seguro:** Nunca envía datos sensibles; aprende localmente.
-  **Integración sencilla:** Compatible con Angular 17+, Signals y Reactive Forms.

## Stack técnico

| Capa | Tecnología |
|------|-------------|
| Frontend | Angular 17 + Signals + Reactive Forms |
| IA / NLP | Hugging Face API (modelo `google/flan-t5-small`) |
| IA / NLP | OpenAI API (modelo `gpt-4o-mini`) |
| Cache | IndexedDB / LocalStorage |
| UI | Angular Material |
| Testing | Jest + Angular Testing Library |
| Visualización opcional | Recharts para métricas de uso |

## Arquitectura

ng-ai-forms
- AiFieldComponent (campo + autocompletado)
- AiSuggesterService (coordinador IA + cache)
 ├── FormCacheService (almacenamiento local)
 └── AiAdapter (interfaz para proveedores IA)
       └── HuggingFaceAdapter (implementación actual)
