#!/bin/bash

# Fullstack Template Setup Script
# This script helps you set up the fullstack template for development

set -e

echo "🚀 Setting up Fullstack Template..."

# Colors for output
RED='\033[0;31m'
GREEN='\033[0;32m'
YELLOW='\033[1;33m'
BLUE='\033[0;34m'
NC='\033[0m' # No Color

# Function to print colored output
print_status() {
    echo -e "${BLUE}[INFO]${NC} $1"
}

print_success() {
    echo -e "${GREEN}[SUCCESS]${NC} $1"
}

print_warning() {
    echo -e "${YELLOW}[WARNING]${NC} $1"
}

print_error() {
    echo -e "${RED}[ERROR]${NC} $1"
}

# Check if Node.js is installed
check_node() {
    if ! command -v node &> /dev/null; then
        print_error "Node.js is not installed. Please install Node.js 18 or later."
        exit 1
    fi

    NODE_VERSION=$(node -v | cut -d 'v' -f 2 | cut -d '.' -f 1)
    if [ "$NODE_VERSION" -lt 18 ]; then
        print_error "Node.js version 18 or later is required. Current version: $(node -v)"
        exit 1
    fi

    print_success "Node.js $(node -v) detected"
}

# Check if Docker is installed
check_docker() {
    if ! command -v docker &> /dev/null; then
        print_warning "Docker is not installed. Some features may not work without Docker."
        return 1
    fi

    if ! docker info &> /dev/null; then
        print_warning "Docker is not running. Please start Docker daemon."
        return 1
    fi

    print_success "Docker is available and running"
    return 0
}

# Install dependencies
install_dependencies() {
    print_status "Installing dependencies..."
    npm install
    print_success "Dependencies installed"
}

# Build shared package
build_shared() {
    print_status "Building shared package..."
    npm run build --workspace=@fullstack-template/shared
    print_success "Shared package built"
}

# Copy environment files
setup_env_files() {
    print_status "Setting up environment files..."

    # Root .env
    if [ ! -f .env ]; then
        cp .env.example .env
        print_success "Created root .env file"
    else
        print_warning "Root .env file already exists"
    fi

    # Frontend .env
    if [ ! -f apps/frontend/.env ]; then
        cp apps/frontend/.env.example apps/frontend/.env
        print_success "Created frontend .env file"
    else
        print_warning "Frontend .env file already exists"
    fi

    # Backend .env
    if [ ! -f apps/backend/.env ]; then
        cp apps/backend/.env.example apps/backend/.env
        print_success "Created backend .env file"
    else
        print_warning "Backend .env file already exists"
    fi
}

# Start databases with Docker
start_databases() {
    if check_docker; then
        print_status "Starting databases with Docker..."
        docker-compose up -d postgres redis
        
        # Wait for databases to be ready
        print_status "Waiting for databases to be ready..."
        sleep 10
        
        print_success "Databases started"
        return 0
    else
        print_warning "Skipping database setup. Please ensure PostgreSQL and Redis are available manually."
        return 1
    fi
}

# Setup database
setup_database() {
    print_status "Setting up database..."
    
    cd apps/backend
    
    # Generate Prisma client
    npx prisma generate
    print_success "Prisma client generated"
    
    # Run migrations
    npx prisma migrate dev --name init
    print_success "Database migrations applied"
    
    # Seed database
    npx prisma db seed
    print_success "Database seeded with initial data"
    
    cd ../..
}

# Display next steps
show_next_steps() {
    echo ""
    echo "🎉 Setup completed successfully!"
    echo ""
    echo "Next steps:"
    echo "1. Start the development servers:"
    echo "   ${GREEN}npm run dev${NC}"
    echo ""
    echo "2. Or start services individually:"
    echo "   ${GREEN}npm run dev:frontend${NC}  # Frontend only"
    echo "   ${GREEN}npm run dev:backend${NC}   # Backend only"
    echo ""
    echo "3. Access your applications:"
    echo "   Frontend:  ${BLUE}http://localhost:3000${NC}"
    echo "   Backend:   ${BLUE}http://localhost:3001${NC}"
    echo "   API Docs:  ${BLUE}http://localhost:3001/docs${NC}"
    if check_docker &> /dev/null; then
        echo "   pgAdmin:   ${BLUE}http://localhost:5050${NC} (admin@fullstack.dev / admin)"
    fi
    echo ""
    echo "4. Read the documentation:"
    echo "   ${BLUE}README.md${NC} for detailed instructions"
    echo ""
    echo "Happy coding! 🚀"
}

# Main setup flow
main() {
    echo "Checking prerequisites..."
    check_node
    
    install_dependencies
    build_shared
    setup_env_files
    
    if start_databases; then
        # Small delay to ensure databases are fully ready
        sleep 5
        setup_database
    else
        print_warning "Database setup skipped. Please run manually when databases are available:"
        print_warning "cd apps/backend && npx prisma migrate dev && npx prisma db seed"
    fi
    
    show_next_steps
}

# Run main function
main "$@"