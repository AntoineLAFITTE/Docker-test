FROM node:20-alpine

# Crée un utilisateur non-root (bonne pratique)
RUN addgroup -S app && adduser -S app -G app
WORKDIR /app

COPY package.json ./
RUN npm install --omit=dev=false

COPY . .

EXPOSE 3000
USER app
CMD ["npm", "run", "dev"]
