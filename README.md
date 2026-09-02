# DKTore LinkHub

LinkHub personal de DKTore con estética dark/gótica/deathcore limpia y responsive.

## Stack
- HTML5
- Tailwind CSS CDN
- CSS personalizado
- JavaScript Vanilla ES Modules
- Arquitectura MVC ligera
- JSON como fuente de enlaces
- Vercel

## Editar enlaces
Modifica `data/links.json`. No necesitas tocar el HTML.

## DKTore Story
No encontré una URL verificable del canal DKTore Story en las búsquedas disponibles. La tarjeta queda preparada como `Próximamente`. Cuando tengas la URL, abre `data/links.json`, busca `id: "story"` y sustituye `null` por la URL.

## Vercel
- Framework Preset: Other
- Build Command: vacío
- Output Directory: vacío
- Root Directory: ./

## GitHub
```bash
git init
git add .
git commit -m "feat: DKTore LinkHub"
git branch -M main
git remote add origin https://github.com/TU_USUARIO/dktore-linkhub.git
git push -u origin main
```


## Logotipos oficiales integrados

Esta versión incorpora las cuatro variantes proporcionadas:

- `dktore-red-main`
- `dktore-white`
- `dktore-blue`
- `dktore-red`

La cabecera cambia suavemente entre ellas y permite seleccionar manualmente una variante.
Para rendimiento web se incluyen copias WebP optimizadas, manteniendo también los PNG originales.

## Actualización de enlaces

- YouTube DKTore Dev: https://www.youtube.com/@DKTore_Dev
- YouTube DKTore History: https://www.youtube.com/@DktoreHistory
- Portafolio: https://portafolio-reac-sth.vercel.app

El portafolio aparece como un **portal oscuro flotante** en una esquina, separado del directorio principal.
La identidad textual principal ahora usa: `DEVELOPER · GAMER · HISTORY`.
