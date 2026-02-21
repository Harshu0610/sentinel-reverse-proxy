FROM node:18-alpine
WORKDIR /app

# Copy package files first for better caching
COPY package*.json ./
RUN npm install

# Copy everything else
COPY . .

# Check if index.html exists during build (for debugging)
RUN ls -la

# Build the app
RUN npm run build

# Install serve to run the static files
RUN npm install -g serve
EXPOSE 3000
CMD ["serve", "-s", "dist", "-p", "3000"]