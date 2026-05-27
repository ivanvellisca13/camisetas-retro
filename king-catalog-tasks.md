# King Catalog — Tareas Pendientes

## Hecho ✅
- [x] Subido a GitHub: github.com/ivanvellisca13/king-catalog
- [x] Desplegado en Vercel: https://king-catalog-5zjg.vercel.app/
- [x] WhatsApp real configurado: 34622719020
- [x] Tallas con precio escalonado: 2XL +2€ / 3XL +3€ / 4XL +4€
- [x] Carrito con talla, nombre, dorsal, cantidad → envío por WhatsApp con enlace a foto
- [x] Parches por liga/equipo con aviso de precio
- [x] Parche HP solo para Real Madrid (+3€)
- [x] Modo oscuro con toggle 🌙/☀️ en el header
- [x] Cortavientos/chaquetas separados de Camisetas (categoría propia "Cortavientos")
- [x] Caché de imágenes 7 días en CDN de Vercel
- [x] Categoría Niños añadida (Yupoo ID: 4536617, precio: 15€)
- [x] Sidebar lateral con menú desplegable (mobile drawer + desktop fijo)
- [x] Barra de búsqueda siempre visible en el header
- [x] Depuración completa del código: lib/utils.js compartido, eliminación de duplicados, dark mode en info.js

## Pendiente
- [ ] Cambiar URL (dominio propio o subdominio vercel limpio)
- [ ] Añadir NBA — álbum de kinggroupbrazil protegido con contraseña, necesita otro proveedor
- [ ] Revisar productos "Camisetas de Fútbol" sin liga detectada (equipos oscuros)

## Mantenimiento
- Actualizar productos: `npm run scrape` (re-scrapea todos desde Yupoo)
- Actualizar solo chandals: `node scripts/scrape-chandals.mjs`
- Tras scrape → commit + push a main → Vercel despliega automáticamente

## Contexto técnico
- Proyecto local: `C:\Users\IvanVellisca\king-catalog` (también en `/mnt/c/Users/IvanVellisca/king-catalog` desde WSL)
- Repo GitHub: github.com/ivanvellisca13/king-catalog
- Deploy: https://king-catalog-5zjg.vercel.app/ (Vercel, cuenta ivanvellisca13)
- Env vars en Vercel: `NEXT_PUBLIC_WHATSAPP_NUMBER=34622719020` · `NEXT_PUBLIC_STORE_NAME=King Catalog`
- Proveedor imágenes: kinggroupbrazil.x.yupoo.com
- Productos: ~4040 en `data/products.json` (incluye 420 Niños)
- Precios: retro 25€ / normal 20€ / niños 15€ / chandal top 45€ / chandal full 60€ / cortavientos 35€ / cortavientos+pantalón 38€
- Imágenes: siempre a través de `/api/img` con Referer de Yupoo (URLs directas bloqueadas)
- NO usar Google Sheets ni wsrv.nl (abandonados — no funcionan en Vercel)
- Categorías: La Liga / Premier / Serie A / Bundesliga / Ligue 1 / Eredivisie / Selecciones / Retro / Niños / Cortavientos / Chandal y Entrenamiento
- Yupoo IDs: La Liga=4096075, Premier=4973196, Serie A=4973198, Bundesliga=4973201, Ligue 1=4974093, Eredivisie=4973197, Selecciones=4974113+5063963, Retro=4974100, Chandal=5029530, Kids=4536617
- Arquitectura: constantes compartidas en lib/utils.js (WHATSAPP_NUMBER, STORE_NAME, proxyImg, formatWhatsAppUrl)
- Push con token: `git push https://<TOKEN>@github.com/ivanvellisca13/king-catalog.git main` → luego `git remote set-url origin https://github.com/ivanvellisca13/king-catalog.git`
