# Use Node 20 Alpine
FROM node:20-alpine

# Set working directory
WORKDIR /app

# Install dependencies first (leveraging Docker cache)
COPY package*.json ./
RUN npm install

# Install dev dependencies globally if needed
RUN npm install -g ts-node-dev @nestjs/cli

# Copy the rest of the source code
COPY . .

# Expose NestJS default port
EXPOSE 3000

# Run NestJS in watch mode for live reload
CMD ["npm", "run", "start:dev"]
