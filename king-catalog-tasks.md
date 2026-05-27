# King Catalog — Tareas Pendientes

## Inmediato
- [ ] **Desplegar a Vercel**: `cd /mnt/c/Users/IvanVellisca/king-catalog && npx vercel --prod`
- [ ] Verificar que `NEXT_PUBLIC_WHATSAPP_NUMBER` en Vercel tiene el número real (no el placeholder `34600000000`)
- [ ] Comprobar en camismolan.vercel.app que el filtro de dos filas funciona (Todos / Camisetas / Chandals + subligas)
- [ ] Probar página de producto: talla, parche, nombre, número → precio dinámico en botón WhatsApp

## Mejoras opcionales
- [ ] Renombrar categoría "Camisetas de Fútbol" a "Otras Ligas" en `components/CategoryFilter.jsx` (línea 1, array `JERSEY_LEAGUES`)
- [ ] Decidir si las training shirts (Short Sleeves, Vest, Polo) en la sección Chandal deben moverse a Camisetas
- [ ] Añadir NBA — el álbum de kinggroupbrazil en Yupoo está protegido con contraseña, necesitaría otro proveedor
- [ ] Revisar si los 81 productos en "Camisetas de Fútbol" (equipos muy oscuros) necesitan clasificación manual

## Mantenimiento
- Actualizar productos: `npm run scrape` (re-scrapea todos desde Yupoo)
- Actualizar solo chandals: `node scripts/scrape-chandals.mjs`
- Después de scrape, hacer build: `npx next build` y luego `npx vercel --prod`

## Contexto técnico
- Proyecto: `/mnt/c/Users/IvanVellisca/king-catalog`
- Deploy: camismolan.vercel.app (Vercel Pro trial, se pasa a Hobby automáticamente)
- Proveedor: kinggroupbrazil.x.yupoo.com
- Productos: 3641 en `data/products.json`
- Precios: retro 25€ / normal 20€ / chandal top 45€ / chandal full 60€ / cortavientos 35€ / cortavientos+pantalón 38€
- Imágenes: siempre a través de `/api/img` con Referer de Yupoo (URLs directas bloqueadas)
- NO usar Google Sheets ni wsrv.nl (abandonados — no funcionan en Vercel)
