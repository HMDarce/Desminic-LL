Actúa como arquitecto senior full-stack y genera un sistema CRM modular, escalable, open source y gratuito para una empresa minera/industrial. El sistema debe centralizar varios procesos internos en una sola plataforma administrativa.

Objetivo general:
Crear una aplicación web tipo CRM interno, con panel de control general, administración de usuarios, roles, permisos, formularios por área, generación de PDF, envío por correo o WhatsApp, gestión de menú semanal de comida, confirmación de comensales, inventario de radios y solicitud de salas de reuniones con calendario.

Condiciones obligatorias:
- No usar servicios SaaS de pago.
- No depender de servidores externos de pago.
- Usar tecnologías open source y gratuitas.
- Todo debe estar preparado para ejecutarse localmente o en un servidor propio.
- Toda la información debe almacenarse en una sola base de datos.
- La arquitectura debe ser modular para añadir más funciones en el futuro.
- El diseño debe ser moderno, limpio, profesional y responsive.
- El idioma principal del sistema debe ser español.
- Preparar el proyecto para poder crecer hacia producción.

Stack técnico sugerido:
Frontend:
- React con Vite.
- Tailwind CSS.
- React Router.
- Axios o Fetch.
- FullCalendar o alternativa open source para calendario.
- React Hook Form para formularios.
- Zod o Yup para validaciones.

Backend:
- Node.js con Express.
- API REST modular.
- Autenticación con JWT.
- Control de roles y permisos.
- Subida de archivos cuando sea necesario.

Base de datos:
- PostgreSQL como base de datos principal.
- Prisma ORM o Sequelize.
- Todas las tablas deben vivir en una sola DB.

PDF:
- Generar PDF desde backend usando una librería open source como PDFKit, Puppeteer o similar.
- Los PDF deben generarse con formato personalizable por tipo de formulario.
- Deben incluir encabezado, logo opcional, fecha, área solicitante, campos del formulario, firmas o aprobaciones si aplica.

Correo:
- Implementar envío de correo usando Nodemailer.
- Configurar SMTP mediante variables de entorno.
- No quemar credenciales en el código.

WhatsApp:
- Como opción gratuita inicial, generar enlace tipo wa.me con mensaje prellenado.
- Dejar preparada una capa de servicio para integrar en el futuro una API de WhatsApp si la empresa lo permite.
- No usar servicios de pago por defecto.

Módulos requeridos:

1. Panel de control general
Crear un dashboard principal con:
- KPIs generales.
- Cantidad de formularios enviados.
- Cantidad de PDF generados.
- Confirmaciones de comida.
- Radios inventariados.
- Solicitudes de sala pendientes/aprobadas.
- Actividad reciente.
- Accesos rápidos a módulos.
- Estado de módulos: activo, en diseño, pendiente, etc.
- Sección de administración general.

2. Módulo de formularios por área
Debe permitir:
- Crear formularios dinámicos por área.
- Configurar campos: texto, número, fecha, selección, checkbox, textarea, archivo.
- Guardar respuestas en la base de datos.
- Generar PDF al finalizar.
- Enviar PDF por correo.
- Compartir por WhatsApp mediante enlace.
- Tener estados: borrador, enviado, aprobado, rechazado, finalizado.
- Registrar historial de cambios.
- Permitir plantillas por área: IT, Seguridad, Operaciones, Cocina, Recursos Humanos, Mantenimiento, etc.
- Dejar estructura preparada para firmas o aprobaciones.

3. Módulo de comida
Debe tener dos interfaces:

A. Interfaz para cocinera / cocina:
- Crear menú semanal.
- Registrar desayuno, almuerzo, cena o tiempos configurables.
- Definir fecha, plato principal, acompañamientos, bebida y notas.
- Publicar menú semanal.
- Editar menú.
- Ver cantidad de personas confirmadas por día y tiempo de comida.

B. Interfaz para comensales:
- Ver menú semanal.
- Confirmar asistencia a comida.
- Seleccionar día y tiempo de comida.
- Opcional: observaciones.
- Evitar duplicados por usuario, fecha y tiempo.
- Mostrar confirmación registrada.

4. Módulo de inventario de radios
Debe permitir registrar:
- Código interno.
- Marca.
- Modelo.
- Número de serie.
- Tipo de radio.
- Área asignada.
- Usuario responsable.
- Estado: activo, dañado, en reparación, dado de baja, disponible.
- Fecha de asignación.
- Fecha de última revisión.
- Observaciones.
- Historial de movimientos.
- Mantenimientos realizados.
- Exportar listado a PDF o Excel si es posible.

5. Módulo de salas de reuniones
Debe permitir:
- Solicitar sala de reuniones.
- Seleccionar fecha en calendario.
- Seleccionar hora de inicio y hora de fin.
- Seleccionar sala disponible.
- Validar que no exista cruce de horario para la misma sala.
- Cantidad de participantes como campo opcional.
- Tema de reunión como campo opcional.
- Estado: solicitada, aprobada, rechazada, cancelada.
- Vista calendario mensual/semanal/diaria.
- Vista de solicitudes pendientes para administrador.
- Notificación por correo al solicitante cuando se apruebe o rechace.

6. Módulo de notificaciones
Debe contemplar:
- Notificaciones internas dentro del sistema.
- Envío por correo.
- Enlace para WhatsApp.
- Plantillas de mensajes.
- Registro de notificaciones enviadas.
- Estado: pendiente, enviada, fallida.

7. Módulo de administración
Debe incluir:
- Gestión de usuarios.
- Roles: administrador, supervisor, cocina, usuario, inventario, aprobador.
- Permisos por módulo.
- Catálogos generales: áreas, salas, estados, tipos de formularios, tipos de comida, estados de radio.
- Configuración SMTP.
- Configuración de nombre de empresa.
- Logo de empresa opcional.
- Auditoría de acciones.
- Parámetros generales del sistema.

Diseño de base de datos:
Generar modelos para:
- users
- roles
- permissions
- role_permissions
- areas
- forms
- form_fields
- form_submissions
- form_submission_values
- generated_pdfs
- food_menus
- food_menu_items
- food_confirmations
- radios
- radio_movements
- radio_maintenance
- meeting_rooms
- meeting_room_requests
- notifications
- email_logs
- system_settings
- audit_logs

Requisitos de seguridad:
- Login con usuario y contraseña.
- Contraseñas hasheadas con bcrypt.
- JWT para sesiones.
- Middleware de autenticación.
- Middleware de autorización por rol/permiso.
- Validación de datos en backend.
- Sanitización básica de entradas.
- Variables sensibles en archivo .env.
- No exponer contraseñas ni tokens.

Estructura esperada del proyecto:
Crear una estructura similar a:

/crm-open-source
  /backend
    /src
      /config
      /controllers
      /middlewares
      /models o /prisma
      /routes
      /services
      /utils
      /templates
      app.js
      server.js
    .env.example
    package.json
  /frontend
    /src
      /components
      /layouts
      /pages
        /dashboard
        /forms
        /food
        /radios
        /rooms
        /notifications
        /admin
        /auth
      /services
      /hooks
      /routes
      /utils
      App.jsx
      main.jsx
    package.json
  README.md
  docker-compose.yml opcional

Entregables que debes generar:
1. Estructura completa del proyecto.
2. Backend funcional con Express.
3. Frontend funcional con React.
4. Modelo de base de datos con Prisma para PostgreSQL.
5. Migraciones iniciales o schema.prisma.
6. Rutas API para cada módulo.
7. Pantallas principales:
   - Login.
   - Dashboard general.
   - Formularios.
   - Menú semanal cocina.
   - Vista de comensales.
   - Inventario de radios.
   - Solicitud de sala.
   - Calendario de salas.
   - Administración.
8. Componentes reutilizables:
   - Sidebar.
   - Topbar.
   - Cards KPI.
   - DataTable.
   - Modal.
   - FormBuilder básico.
   - CalendarView.
   - StatusBadge.
9. Servicios:
   - authService.
   - pdfService.
   - emailService.
   - whatsappService.
   - notificationService.
   - auditService.
10. Archivo README con instrucciones claras para instalar y ejecutar.

Criterios visuales:
- Usar un diseño profesional tipo dashboard empresarial.
- Sidebar lateral con módulos.
- Colores sobrios: azul, gris, blanco, verde para éxito, amarillo para alerta, rojo para error.
- Tarjetas con bordes redondeados.
- Tablas limpias.
- Botones claros.
- Formularios ordenados.
- Responsive para escritorio y tablet.

Datos iniciales:
Crear seeds o datos de ejemplo:
- Usuario administrador:
  email: admin@empresa.local
  password: Admin123*
- Roles básicos.
- Áreas de ejemplo: IT, Cocina, Seguridad, Operaciones, Mantenimiento, Recursos Humanos.
- Salas de ejemplo: Sala Principal, Sala Operaciones, Sala Gerencia.
- Algunos radios de prueba.
- Menú semanal de ejemplo.

Instrucciones para desarrollo:
- Primero crea la estructura del proyecto.
- Luego genera el backend con modelos, rutas, controladores y servicios.
- Después genera el frontend con navegación y pantallas.
- Integra frontend con backend mediante API REST.
- Asegúrate de que el proyecto pueda ejecutarse con comandos simples.
- Documenta todo en README.
- No uses dependencias de pago.
- Si alguna integración externa no puede ser completamente gratuita, crea una implementación base gratuita y deja la interfaz preparada para integración futura.

Comandos esperados:
Backend:
npm install
npm run dev

Frontend:
npm install
npm run dev

Base de datos:
npx prisma migrate dev
npx prisma db seed

Variables de entorno esperadas:
DATABASE_URL=
JWT_SECRET=
SMTP_HOST=
SMTP_PORT=
SMTP_USER=
SMTP_PASS=
SMTP_FROM=
APP_NAME=
APP_URL=

Resultado esperado:

# Mapa de avances y mejoras del proyecto

## 1. Visión general del rumbo
El proyecto ya tiene una base técnica sólida y una arquitectura pensada para crecer. El siguiente objetivo es convertir esa base en un sistema funcional, usable y confiable para operaciones reales dentro de la empresa.

## 2. Estado actual
- Base modular de backend y frontend
- Estructura preparada para módulos de formularios, comida, radios, salas y administración
- Modelos iniciales con Prisma y una idea clara de la base de datos
- Pantallas iniciales de navegación y módulos principales

## 3. Áreas de mejora prioritarias

### A. Funcionalidad core
- Completar autenticación con roles y permisos reales
- Hacer que cada módulo tenga CRUD completo y flujo real de negocio
- Unificar los procesos de creación, edición, aprobación y seguimiento

### B. Experiencia de usuario
- Mejorar la navegación y consistencia visual del sistema
- Reducir pasos innecesarios en formularios y solicitudes
- Añadir estados claros de carga, éxito y error

### C. Seguridad y confiabilidad
- Validar entradas en el backend con reglas más estrictas
- Proteger rutas por rol y permisos
- Preparar logs, auditoría y manejo de errores centralizado

### D. Integraciones útiles
- Envío de correos con plantillas reales
- Generación de PDF por tipo de formulario o solicitud
- Enlace de WhatsApp prellenado y notificaciones internas

### E. Escalabilidad y operación
- Preparar despliegue con Docker y variables de entorno bien organizadas
- Documentar procesos de instalación y uso
- Crear pruebas básicas para módulos críticos

## 4. Fases recomendadas de avance

### Fase 1: Consolidar la base
- Finalizar login y permisos
- Definir catálogos base y estados de negocio
- Estandarizar respuestas de API y manejo de errores

### Fase 2: Hacerlo funcional
- Completar módulos de formularios, comida, radios y salas con operaciones reales
- Añadir historial, estados y alertas básicas
- Integrar dashboard con KPIs operativos

### Fase 3: Mejorar la productividad
- Automatizar correos, PDFs y notificaciones
- Agregar reportes y exportaciones simples
- Mejorar los flujos de aprobación y seguimiento

### Fase 4: Prepararlo para producción
- Dockerización y despliegue
- Monitoreo, logs y respaldo básico
- Manual de usuario y documentación técnica

## 5. Propuesta de prioridad rápida
1. Terminar autenticación y permisos
2. Completar un flujo real del módulo de formularios
3. Integrar menú de comida y confirmaciones
4. Añadir solicitudes de sala con calendario
5. Incorporar PDF, correo y notificaciones
6. Preparar despliegue y documentación

## 6. Dirección recomendada
La ruta ideal es avanzar de una base técnica sólida hacia un CRM operativo, útil para la empresa, con enfoque en seguridad, trazabilidad, facilidad de uso y capacidad de crecimiento.
Quiero un CRM modular funcional en su primera versión, con arquitectura limpia, código organizado, buenas prácticas y preparado para crecer. No generes sólo maquetas visuales; genera código funcional conectado a backend y base de datos, aunque algunas funciones avanzadas queden como implementación base.

Crea este proyecto completo en la carpeta actual. Empieza generando la estructura de carpetas y archivos base. Si el proyecto es muy grande, divídelo por fases, pero genera código funcional desde la primera fase.