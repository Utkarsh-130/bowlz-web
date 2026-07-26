FROM node:20-alpine AS base

# Set working directory inside container
WORKDIR /app

# Copy only backend package files
COPY package.json package-lock.json ./

# Install production dependencies
RUN npm ci --production

# Copy backend source code
COPY . .

# Expose port (backend runs on 3000 by default, adjust via env)
EXPOSE 3000
ENV PORT=3000

# Start the backend server
CMD ["node", "server.js"]
