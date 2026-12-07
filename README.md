# TaskFlow

Sistema web de **gestión de tareas** desarrollado como examen final regular del Módulo Programador Web,
Tecnicatura Superior en Desarrollo Web y Aplicaciones Digitales (ISPC).

Permite **listar y registrar tareas**, cada una con título, descripción, estado (completada / pendiente) y fecha de creación.
El backend expone una API REST con Django REST Framework, y el frontend en Angular la consume.

## Tecnologías

| Capa          | Tecnología                                                   |
| ------------- | ------------------------------------------------------------ |
| Base de datos | MySQL 8                                                      |
| Backend       | Python, Django 5, Django REST Framework, django-cors-headers |
| Frontend      | Angular 18 (componentes standalone), TypeScript, RxJS        |
| Gestión       | Git, GitHub (Issues, Milestones, Projects/Kanban)            |

## Estructura

```
TaskFlow/
├── database/     → script SQL (base, tabla tareas_tarea y datos de ejemplo)
├── backend/      → proyecto Django (taskflow_backend) + app "tareas"
└── frontend/     → aplicación Angular
```

## API

| Método | Endpoint       | Descripción            |
| ------ | -------------- | ---------------------- |
| GET    | `/api/tareas/` | Lista todas las tareas |
| POST   | `/api/tareas/` | Crea una tarea nueva   |

Ejemplo de tarea:

```json
{
  "id": 1,
  "titulo": "Configurar entorno",
  "descripcion": "Instalar Django y DRF",
  "completada": true,
  "fecha_creacion": "2026-06-01"
}
```
## Gestión del proyecto

La organización del proyecto está documentada en la **[Wiki](https://github.com/virginia-garcia/TaskFlow/wiki)**:
metodología, roles, flujo de trabajo con Git, Definition of Done.

- [Issues](https://github.com/virginia-garcia/TaskFlow/issues?q=is%3Aissue)
- [Milestone: Entrega final](https://github.com/virginia-garcia/TaskFlow/milestones)
- [Tablero Kanban](https://github.com/users/virginia-garcia/projects/1)
## Cómo ejecutar

**Requisitos:** Python 3.11+, MySQL 8, Node.js 20+.

### 1. Base de datos

```bash
mysql -u root -p < database/taskflow.sql
```

### 2. Backend (http://localhost:8000)

```bash
cd backend
python -m venv venv
venv\Scripts\activate          # Mac/Linux: source venv/bin/activate
pip install -r requirements.txt
python manage.py migrate --fake-initial
python manage.py runserver
```

### 3. Frontend (http://localhost:4200)

```bash
cd frontend
npm install
npm start
```
