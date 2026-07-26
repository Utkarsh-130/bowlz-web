# ---------- Builder ----------
FROM node:20-alpine AS builder
WORKDIR /app

# Copy package files first (allows Docker layer caching)
COPY package.json package-lock.json ./

# Install all dependencies (dev + prod) needed for the build
RUN npm ci

# Now copy the rest of the source code
COPY . .

# Build the Vite/React application
RUN npm run build

# ---------- Production (nginx) ----------
FROM nginx:alpine
# Copy only the compiled static assets into nginx
COPY --from=builder /app/dist /usr/share/nginx/html

# Copy a custom nginx config if you have one, or just use default
# EXPOSE 80 is handled by default nginx image
EXPOSE 80

# Run nginx in the foreground
CMD ["nginx", "-g", "daemon off;"]
