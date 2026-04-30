FROM node:lts-alpine

WORKDIR /app

COPY server.js .

EXPOSE 4444

CMD ["node", "server.js"]
