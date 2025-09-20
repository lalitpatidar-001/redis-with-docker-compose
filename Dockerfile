# Use Node 20
FROM node:20

# Set working directory
WORKDIR /app

# Copy package.json and package-lock.json
COPY package*.json ./

# Install dependencies
RUN npm install

# Copy source code
COPY . .

# Build TypeScript
RUN npm run build

ENV REDIS_URL=redis://redis:6379

# Expose port
EXPOSE 3001

# Start the app
CMD ["node", "dist/index.js"]
