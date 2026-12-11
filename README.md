# Sistema de Gestión de Iglesias — Iglesia Casa de Esperanza

Proyecto final de Tecnologías Web II (SIS-215). React + TypeScript + React Router + JWT.

## Ejecutar

```bash
npm install
npm run dev      # http://localhost:5173
npm run build    # revisa tipos y compila
npm run lint
```

## Cuentas de prueba

| Rol | Usuario | Contraseña |
| --- | --- | --- |
| Administrador | emilys | emilyspass |
| Invitado | averyp | averyppass |

## APIs

- [DummyJSON](https://dummyjson.com): login, JWT, usuarios y roles.
- [JSONPlaceholder](https://jsonplaceholder.typicode.com): registros (GET, POST, PUT, DELETE), adaptados como miembros.

JSONPlaceholder no guarda los cambios; la aplicación los conserva en `localStorage`.
El botón **Restaurar datos** vuelve a la lista original.

## Estructura

`src/` → `assets`, `components`, `context`, `hooks`, `pages`, `routes`, `services`, `types`, `utils`.

## Despliegue

En Vercel (preset Vite). `vercel.json` hace que las rutas funcionen al recargar.

**Aplicación publicada:** https://iglesia-casa-de-esperanza.vercel.app
