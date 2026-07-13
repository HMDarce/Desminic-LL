# CRM Backend

Backend Express para CRM modular.

Instalación:

```bash
cd backend
npm install
cp .env.example .env
# editar .env
npm run migrate
npm run seed
npm run dev
```

Endpoints:
- POST /api/auth/login
- GET /api/users
- GET /api/areas
- GET /api/meetings/rooms
- POST /api/meetings/request
- GET /api/radios
- GET /api/food/menus
- POST /api/food/menus
- POST /api/food/confirm
- GET /api/forms
- POST /api/forms
- POST /api/forms/submit
- GET /api/notifications
- POST /api/notifications
- GET /api/settings
- POST /api/settings

