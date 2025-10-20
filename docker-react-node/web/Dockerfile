FROM node:20-alpine

RUN addgroup -S app && adduser -S app -G app
WORKDIR /app

COPY package.json ./
RUN npm install

COPY . .

EXPOSE 5173
USER app
CMD ["npm", "run", "dev"]
