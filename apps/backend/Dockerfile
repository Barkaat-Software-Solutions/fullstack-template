# Multi-stage build for production
FROM node:18-alpine as builder

WORKDIR /app

# Install dependencies for native modules
RUN apk add --no-cache libc6-compat

# Copy package files
COPY package*.json ./
COPY ../../packages/shared/package*.json /shared/

# Install all dependencies (including dev dependencies for build)
RUN npm ci

# Copy shared package and build it
COPY ../../packages/shared /shared
RUN cd /shared && npm run build

# Copy source code
COPY . .

# Generate Prisma client
RUN npx prisma generate

# Build the application
RUN npm run build

# Production stage
FROM node:18-alpine as production

WORKDIR /app

# Install dependencies for native modules
RUN apk add --no-cache libc6-compat curl

# Create non-root user
RUN addgroup -g 1001 -S nodejs && adduser -S nestjs -u 1001

# Copy package files
COPY package*.json ./
COPY ../../packages/shared/package*.json /shared/

# Install only production dependencies
RUN npm ci --only=production && npm cache clean --force

# Copy shared package
COPY --from=builder /shared/dist /shared/dist
COPY --from=builder /shared/package.json /shared/

# Copy built application
COPY --from=builder /app/dist ./dist
COPY --from=builder /app/node_modules/.prisma ./node_modules/.prisma
COPY --from=builder /app/prisma ./prisma

# Create uploads directory
RUN mkdir -p uploads && chown -R nestjs:nodejs uploads

# Switch to non-root user
USER nestjs

EXPOSE 3001

# Health check
HEALTHCHECK --interval=30s --timeout=3s --start-period=5s --retries=3 \
  CMD curl -f http://localhost:3001/health || exit 1

CMD ["node", "dist/main.js"]