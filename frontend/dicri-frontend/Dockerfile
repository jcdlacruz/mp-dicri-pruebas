# ETAPA 1: Construcción de la aplicación React (Vite)
# 🔥 CAMBIO: node:18-alpine → node:20-alpine
FROM node:20-alpine AS build
WORKDIR /app
COPY package*.json ./
RUN npm install
COPY . .
# Genera los archivos estáticos en /app/dist
RUN npm run build 

# ETAPA 2: Servir la aplicación con Nginx ligero
FROM nginx:alpine
# Copia los archivos estáticos de la aplicación construida
# Sobrescribe el archivo de configuración por defecto de Nginx
COPY nginx.conf /etc/nginx/conf.d/default.conf

COPY --from=build /app/dist /usr/share/nginx/html
EXPOSE 80
CMD ["nginx", "-g", "daemon off;"]