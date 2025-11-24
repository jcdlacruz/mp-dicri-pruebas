# backend/Dockerfile
FROM node:20-alpine AS build
WORKDIR /usr/src/app

# Instalar dependencias
COPY package*.json ./
RUN npm install

# Copiar el código fuente (excluyendo .env, que no debe subirse)
COPY . . 

EXPOSE 3000

CMD [ "node", "server.js" ]