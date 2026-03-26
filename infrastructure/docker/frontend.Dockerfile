FROM node:20-alpine

WORKDIR /app

COPY package*.json ./
RUN npm install

# We will use volume mount for Next.js folder
EXPOSE 3000
CMD ["npm", "run", "dev"]
