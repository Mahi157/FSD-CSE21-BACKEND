FROM node:22-alpine AS client-build

WORKDIR /app/client
COPY client/package*.json ./
RUN npm ci
COPY client/ ./
RUN npm run build

FROM node:22-alpine
WORKDIR /app
COPY package*.json ./
RUN npm ci --omit=dev
COPY server.js ./
COPY --from=client-build /app/client/dist ./client/dist

ENV PORT=5000
EXPOSE 5000
CMD ["npm", "start"]
