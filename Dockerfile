FROM node:22-alpine

WORKDIR /app

# Primero solo los package*.json para aprovechar la caché de capas
COPY package*.json ./
RUN npm install --omit=dev

# Luego el resto del código
COPY . .

EXPOSE 3000

CMD ["node", "app.js"]
