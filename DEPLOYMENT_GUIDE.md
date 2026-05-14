# Deployment Guide (DigitalOcean)

This guide targets a single DigitalOcean droplet hosting the backend API and the admin panel.

## 1) Provision the droplet
- Ubuntu LTS (22.04 or newer)
- 1vCPU/1GB or higher
- Add your SSH key

## 2) Server setup

```bash
sudo apt update && sudo apt upgrade -y
sudo apt install -y nginx git ufw
```

Enable firewall:

```bash
sudo ufw allow OpenSSH
sudo ufw allow 'Nginx Full'
sudo ufw enable
```

## 3) Install Node.js and PM2

```bash
curl -fsSL https://deb.nodesource.com/setup_20.x | sudo -E bash -
sudo apt install -y nodejs
sudo npm install -g pm2
```

## 4) Install MySQL

```bash
sudo apt install -y mysql-server
sudo mysql_secure_installation
```

Create DB and user:

```sql
CREATE DATABASE course_learning;
CREATE USER 'mrn'@'localhost' IDENTIFIED BY 'yourpassword';
GRANT ALL PRIVILEGES ON course_learning.* TO 'mrn'@'localhost';
FLUSH PRIVILEGES;
```

## 5) Deploy backend API

```bash
cd /var/www
sudo git clone <your-repo-url> master-react-native
cd master-react-native/backend-api
sudo npm install
sudo cp .env.example .env
sudo nano .env
```

Example .env values:

```
PORT=5000
DB_HOST=localhost
DB_PORT=3306
DB_USER=mrn
DB_PASSWORD=yourpassword
DB_NAME=course_learning
DB_SSL=false
DB_CONNECT_TIMEOUT=10000
```

Start with PM2:

```bash
pm2 start index.js --name mrn-api
pm2 save
```

## 6) Deploy admin panel

```bash
cd /var/www/master-react-native/admin-panel
npm install
cp .env.example .env
nano .env
npm run build
```

Set the API base URL in admin-panel/.env to your API domain.

## 7) Nginx configuration

Create two server blocks:

- masterreactnative.dev -> admin panel static build
- api.masterreactnative.dev -> proxy to Node API

Example admin config:

```
server {
  listen 80;
  server_name masterreactnative.dev www.masterreactnative.dev;

  root /var/www/master-react-native/admin-panel/dist;
  index index.html;

  location / {
    try_files $uri /index.html;
  }
}
```

Example API config:

```
server {
  listen 80;
  server_name api.masterreactnative.dev;

  location / {
    proxy_pass http://127.0.0.1:5000;
    proxy_http_version 1.1;
    proxy_set_header Upgrade $http_upgrade;
    proxy_set_header Connection 'upgrade';
    proxy_set_header Host $host;
    proxy_cache_bypass $http_upgrade;
  }
}
```

Reload Nginx:

```bash
sudo nginx -t
sudo systemctl reload nginx
```

## 8) HTTPS with Certbot

```bash
sudo apt install -y certbot python3-certbot-nginx
sudo certbot --nginx -d masterreactnative.dev -d www.masterreactnative.dev
sudo certbot --nginx -d api.masterreactnative.dev
```

## 9) Point mobile app to production API

Set in mobile-app/.env:

```
EXPO_PUBLIC_API_BASE_URL=https://api.masterreactnative.dev
```

## 10) Verify
- https://masterreactnative.dev loads admin panel
- https://api.masterreactnative.dev/health returns JSON

## Notes
- CORS allowlist already includes masterreactnative.dev and api.masterreactnative.dev.
- If you change domains, update backend-api/src/app.js allowlist.
