From node:24-alpine
Workdir /app
Copy package*.json ./
Run npm install
Copy . .
Expose 5000
CMD [ "node", "server.js"]
