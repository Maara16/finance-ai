FROM node:20-alpine

WORKDIR /app

COPY package*.json ./
RUN npm install

COPY tsconfig.json ./
# Since we will use volume mount for /app/src, we don't strictly need to copy it here for dev
# But copying anyway to be safe
COPY ./src ./src

EXPOSE 3001
CMD ["npm", "run", "dev"]
