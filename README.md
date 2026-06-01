# Viña Codao — Web

Landing autocontenida (HTML + CSS + JS inline) empaquetada con **Vite**.

## Desarrollo local

```bash
npm install
npm run dev        # http://localhost:5173
```

## Build de producción

```bash
npm run build      # genera ./dist
npm run preview    # sirve ./dist en http://localhost:4173 para probar
```

El resultado en `dist/` es estático: se puede subir a cualquier servidor.

## Despliegue en un VPS

### Opción A — Docker (recomendada)

```bash
docker build -t vina-codao-web .
docker run -d --name vina-codao -p 80:80 --restart unless-stopped vina-codao-web
```

La web queda disponible en `http://IP_DEL_VPS`.

### Opción B — Sin Docker (Nginx del sistema)

```bash
# En tu máquina o en el VPS
npm install
npm run build

# Copiar el build al directorio que sirve Nginx
sudo rm -rf /var/www/vina-codao
sudo cp -r dist /var/www/vina-codao
```

Bloque de servidor Nginx (`/etc/nginx/sites-available/vina-codao`):

```nginx
server {
    listen 80;
    server_name tudominio.cl www.tudominio.cl;
    root /var/www/vina-codao;
    index index.html;
    location / { try_files $uri $uri/ /index.html; }
}
```

```bash
sudo ln -s /etc/nginx/sites-available/vina-codao /etc/nginx/sites-enabled/
sudo nginx -t && sudo systemctl reload nginx
```

### HTTPS (opcional, con dominio)

```bash
sudo apt install certbot python3-certbot-nginx
sudo certbot --nginx -d tudominio.cl -d www.tudominio.cl
```

## Notas

- El entry de la app es `index.html` (único archivo de la web).
- El formulario envía los datos a un webhook: reemplazar `TU_WEBHOOK_URL_AQUI`
  en `index.html` por la URL real antes de desplegar.
