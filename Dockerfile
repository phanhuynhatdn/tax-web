# Stage 1: Install dependencies
FROM node:18-alpine AS build
WORKDIR /app

COPY package*.json /app

RUN npm install

COPY . .

RUN npm run build 

# Stage 3: Production
FROM node:18-alpine AS runner

# Set the working directory
WORKDIR /app

# Copy chỉ các files cần thiết từ stage build
COPY --from=builder /app/node_modules /app/node_modules
COPY --from=builder /app/dist /app/dist
COPY package*.json .env vite.config.ts /app/

# Start the server in production mode
CMD ["npm", "run", "preview"]
