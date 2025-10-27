#!/bin/bash

# =================================================================
# NestJS Base Template Setup Script
# =================================================================

set -e  # Exit on any error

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

# Function to check if command exists
command_exists() {
    command -v "$1" >/dev/null 2>&1
}

# Check prerequisites
check_prerequisites() {
    print_status "Checking prerequisites..."
    
    # Check Node.js
    if ! command_exists node; then
        print_error "Node.js is not installed. Please install Node.js 18+ and try again."
        exit 1
    fi
    
    NODE_VERSION=$(node --version | cut -d'v' -f2)
    NODE_MAJOR=$(echo $NODE_VERSION | cut -d'.' -f1)
    
    if [ "$NODE_MAJOR" -lt 18 ]; then
        print_error "Node.js version 18+ is required. Current version: $NODE_VERSION"
        exit 1
    fi
    
    print_success "Node.js $NODE_VERSION detected"
    
    # Check npm
    if ! command_exists npm; then
        print_error "npm is not installed."
        exit 1
    fi
    
    NPM_VERSION=$(npm --version)
    print_success "npm $NPM_VERSION detected"
    
    # Check if PostgreSQL is available
    if command_exists psql; then
        print_success "PostgreSQL client detected"
    else
        print_warning "PostgreSQL client not found. Make sure PostgreSQL is installed or use Docker."
    fi
    
    # Check if Docker is available
    if command_exists docker; then
        print_success "Docker detected"
        if command_exists docker-compose; then
            print_success "Docker Compose detected"
        else
            print_warning "Docker Compose not found. Consider installing it for easier development."
        fi
    else
        print_warning "Docker not found. Consider installing it for easier development."
    fi
}

# Setup environment file
setup_environment() {
    print_status "Setting up environment configuration..."
    
    if [ ! -f .env ]; then
        if [ -f .env.example ]; then
            cp .env.example .env
            print_success "Created .env file from .env.example"
            print_warning "Please update the .env file with your specific configuration"
        else
            print_error ".env.example not found"
            exit 1
        fi
    else
        print_warning ".env file already exists, skipping..."
    fi
}

# Install dependencies
install_dependencies() {
    print_status "Installing dependencies..."
    
    npm ci
    
    print_success "Dependencies installed successfully"
}

# Setup database
setup_database() {
    print_status "Setting up database..."
    
    # Generate Prisma client
    print_status "Generating Prisma client..."
    npm run db:generate
    print_success "Prisma client generated"
    
    # Check if DATABASE_URL is set
    if [ -f .env ]; then
        source .env
        if [ -z "$DATABASE_URL" ]; then
            print_warning "DATABASE_URL is not set in .env file"
            print_status "You can either:"
            print_status "1. Set up PostgreSQL manually and update DATABASE_URL"
            print_status "2. Use Docker: docker-compose up postgres -d"
            return
        fi
    fi
    
    # Try to run migrations
    print_status "Running database migrations..."
    if npm run db:push; then
        print_success "Database migrations completed"
        
        # Try to seed database
        print_status "Seeding database..."
        if npm run db:seed; then
            print_success "Database seeded successfully"
        else
            print_warning "Database seeding failed. You can run 'npm run db:seed' manually later."
        fi
    else
        print_warning "Database migrations failed. Please check your DATABASE_URL and database connection."
        print_status "You can run migrations manually later with: npm run db:push"
    fi
}

# Generate JWT secret
generate_jwt_secret() {
    print_status "Checking JWT configuration..."
    
    if [ -f .env ]; then
        JWT_SECRET=$(grep "^JWT_SECRET=" .env | cut -d'=' -f2 | tr -d '"')
        if [ "$JWT_SECRET" = "your-super-secret-jwt-key-change-this-in-production" ] || [ -z "$JWT_SECRET" ]; then
            print_status "Generating secure JWT secret..."
            NEW_JWT_SECRET=$(openssl rand -base64 64 | tr -d "=+/" | cut -c1-64)
            
            # Update .env file
            if command_exists sed; then
                sed -i.backup "s/^JWT_SECRET=.*/JWT_SECRET=$NEW_JWT_SECRET/" .env
                rm -f .env.backup
                print_success "Generated and updated JWT_SECRET in .env file"
            else
                print_warning "Could not automatically update JWT_SECRET. Please update it manually in .env file"
                print_status "Suggested JWT_SECRET: $NEW_JWT_SECRET"
            fi
        else
            print_success "JWT_SECRET is already configured"
        fi
    fi
}

# Build application
build_application() {
    print_status "Building application..."
    
    if npm run build; then
        print_success "Application built successfully"
    else
        print_error "Application build failed"
        exit 1
    fi
}

# Run tests
run_tests() {
    print_status "Running tests..."
    
    if npm run test; then
        print_success "Tests passed"
    else
        print_warning "Some tests failed. Check the output above."
    fi
}

# Setup Git hooks (if .git exists)
setup_git_hooks() {
    if [ -d .git ]; then
        print_status "Setting up Git hooks..."
        
        # Create pre-commit hook
        cat > .git/hooks/pre-commit << 'EOF'
#!/bin/sh
# Run linter and tests before commit
npm run lint && npm run test
EOF
        
        chmod +x .git/hooks/pre-commit
        print_success "Git pre-commit hook installed"
    fi
}

# Main setup function
main() {
    echo "=============================================="
    echo "    NestJS Base Template Setup Script"
    echo "=============================================="
    echo ""
    
    check_prerequisites
    echo ""
    
    setup_environment
    echo ""
    
    install_dependencies
    echo ""
    
    generate_jwt_secret
    echo ""
    
    setup_database
    echo ""
    
    build_application
    echo ""
    
    run_tests
    echo ""
    
    setup_git_hooks
    echo ""
    
    print_success "Setup completed successfully!"
    echo ""
    echo "=============================================="
    echo "    Next Steps"
    echo "=============================================="
    echo ""
    print_status "1. Review and update .env file with your configuration"
    print_status "2. Start the development server:"
    echo "   npm run start:dev"
    echo ""
    print_status "3. Or start with Docker:"
    echo "   docker-compose up"
    echo ""
    print_status "4. Access the application:"
    echo "   - API: http://localhost:3000/api/v1"
    echo "   - Swagger Docs: http://localhost:3000/api/docs"
    echo "   - Health Check: http://localhost:3000/api/v1/health"
    echo ""
    print_status "5. Default test credentials:"
    echo "   - Email: admin@example.com"
    echo "   - Password: AdminPassword123!"
    echo ""
    print_success "Happy coding! 🚀"
}

# Run main function
main "$@"