# HidroVeredal - Página web comercial

Sitio web estático en HTML, CSS y JavaScript, preparado para GitHub Pages.

## Antes de publicar
1. Abre `assets/js/main.js`.
2. Busca `const WHATSAPP_NUMBER = "573000000000";`.
3. Reemplaza el valor por tu número real de WhatsApp colombiano, con indicativo 57 y sin espacios. Ejemplo de formato: `573001234567`.
4. Revisa los planes y funcionalidades en `index.html`. Los precios incluidos son valores sugeridos de lanzamiento; confirma que correspondan a tu oferta real.
5. No anuncies funciones que todavía no estén implementadas. La página aclara que algunas capacidades dependen de la versión.

## Probar localmente
Abre `index.html` en un navegador. Para una prueba local más completa puedes usar la extensión Live Server de VS Code.

## Publicar gratis en GitHub Pages
1. Crea un repositorio nuevo llamado `hidroveredal-web` en GitHub. Para un sitio público de GitHub Pages, selecciona Public.
2. Descomprime este ZIP en tu computador.
3. En Git Bash, entra a la carpeta `HidroVeredal_Web` y ejecuta:

   ```bash
   git init
   git add .
   git commit -m "Publicación inicial de HidroVeredal"
   git branch -M main
   git remote add origin https://github.com/TU_USUARIO/hidroveredal-web.git
   git push -u origin main
   ```

4. En GitHub abre el repositorio > Settings > Pages.
5. En "Build and deployment", selecciona "Deploy from a branch".
6. Selecciona la rama `main` y la carpeta `/ (root)`, luego Save.
7. Espera la publicación. GitHub mostrará la dirección del sitio en Settings > Pages. Normalmente tendrá el formato `https://TU_USUARIO.github.io/hidroveredal-web/`.

## Importante
- GitHub Pages publica sitios estáticos. No ejecuta PHP ni MySQL.
- No subas claves privadas, contraseñas ni datos personales de usuarios.
- El formulario abre WhatsApp con un mensaje preparado; no guarda información en una base de datos.
- El dominio propio puede conectarse más adelante desde Settings > Pages > Custom domain, después de comprarlo y configurar DNS.
