#!/usr/bin/env node

const fs = require('fs')
const path = require('path')
const readline = require('readline')

const rl = readline.createInterface({
  input: process.stdin,
  output: process.stdout
})

const colors = {
  reset: '\x1b[0m',
  bright: '\x1b[1m',
  red: '\x1b[31m',
  green: '\x1b[32m',
  yellow: '\x1b[33m',
  blue: '\x1b[34m',
  magenta: '\x1b[35m',
  cyan: '\x1b[36m'
}

function colorize(text, color) {
  return `${colors[color]}${text}${colors.reset}`
}

function log(message, color = 'reset') {
  console.log(colorize(message, color))
}

function question(query) {
  return new Promise(resolve => rl.question(query, resolve))
}

async function setupProject() {
  log('\n🚀 Welcome to React Base Template Setup!', 'cyan')
  log('=' * 50, 'cyan')

  // Get project information
  const projectName = await question(colorize('\n📝 What is your project name? (react-base-template): ', 'yellow')) || 'react-base-template'
  const projectDescription = await question(colorize('📄 Project description: ', 'yellow')) || 'A React application built with the base template'
  const authorName = await question(colorize('👤 Author name: ', 'yellow')) || 'Your Name'
  const authorEmail = await question(colorize('📧 Author email: ', 'yellow')) || ''
  const gitRepo = await question(colorize('🔗 Git repository URL (optional): ', 'yellow')) || ''
  const apiUrl = await question(colorize('🌐 API base URL (http://localhost:3001/api): ', 'yellow')) || 'http://localhost:3001/api'

  log('\n⚙️  Setting up your project...', 'blue')

  try {
    // Update package.json
    const packageJsonPath = path.join(process.cwd(), 'package.json')
    const packageJson = JSON.parse(fs.readFileSync(packageJsonPath, 'utf8'))
    
    packageJson.name = projectName.toLowerCase().replace(/\s+/g, '-')
    packageJson.description = projectDescription
    packageJson.author = authorEmail ? `${authorName} <${authorEmail}>` : authorName
    
    if (gitRepo) {
      packageJson.repository = {
        type: 'git',
        url: gitRepo
      }
      packageJson.homepage = gitRepo.replace('.git', '#readme')
      packageJson.bugs = {
        url: gitRepo.replace('.git', '/issues')
      }
    }

    fs.writeFileSync(packageJsonPath, JSON.stringify(packageJson, null, 2))
    log('✅ Updated package.json', 'green')

    // Create .env file from .env.example
    const envExamplePath = path.join(process.cwd(), '.env.example')
    const envPath = path.join(process.cwd(), '.env')
    
    if (fs.existsSync(envExamplePath) && !fs.existsSync(envPath)) {
      let envContent = fs.readFileSync(envExamplePath, 'utf8')
      envContent = envContent.replace('VITE_API_BASE_URL=http://localhost:3001/api', `VITE_API_BASE_URL=${apiUrl}`)
      envContent = envContent.replace('VITE_APP_NAME=React Base Template', `VITE_APP_NAME=${projectName}`)
      
      fs.writeFileSync(envPath, envContent)
      log('✅ Created .env file', 'green')
    }

    // Update README.md title
    const readmePath = path.join(process.cwd(), 'README.md')
    if (fs.existsSync(readmePath)) {
      let readmeContent = fs.readFileSync(readmePath, 'utf8')
      readmeContent = readmeContent.replace('# React Base Template', `# ${projectName}`)
      readmeContent = readmeContent.replace(
        'A comprehensive, production-ready React template built with modern technologies and best practices.',
        projectDescription
      )
      
      fs.writeFileSync(readmePath, readmeContent)
      log('✅ Updated README.md', 'green')
    }

    // Update index.html title
    const indexHtmlPath = path.join(process.cwd(), 'index.html')
    if (fs.existsSync(indexHtmlPath)) {
      let htmlContent = fs.readFileSync(indexHtmlPath, 'utf8')
      htmlContent = htmlContent.replace('<title>React Base Template</title>', `<title>${projectName}</title>`)
      htmlContent = htmlContent.replace(
        'content="React Base Template - A comprehensive starter template"',
        `content="${projectName} - ${projectDescription}"`
      )
      
      fs.writeFileSync(indexHtmlPath, htmlContent)
      log('✅ Updated index.html', 'green')
    }

    // Create additional directories if they don't exist
    const additionalDirs = [
      'src/components/forms',
      'src/components/modals',
      'src/contexts',
      'src/lib',
      'docs'
    ]

    additionalDirs.forEach(dir => {
      const dirPath = path.join(process.cwd(), dir)
      if (!fs.existsSync(dirPath)) {
        fs.mkdirSync(dirPath, { recursive: true })
        // Create a .gitkeep file to ensure the directory is tracked
        fs.writeFileSync(path.join(dirPath, '.gitkeep'), '')
      }
    })
    log('✅ Created additional project directories', 'green')

    // Initialize git if not already initialized
    const gitDir = path.join(process.cwd(), '.git')
    if (!fs.existsSync(gitDir)) {
      const { spawn } = require('child_process')
      
      const initGit = spawn('git', ['init'], { stdio: 'pipe' })
      await new Promise((resolve) => {
        initGit.on('close', resolve)
      })
      
      if (gitRepo) {
        const addRemote = spawn('git', ['remote', 'add', 'origin', gitRepo], { stdio: 'pipe' })
        await new Promise((resolve) => {
          addRemote.on('close', resolve)
        })
      }
      
      log('✅ Initialized git repository', 'green')
    }

    // Success message
    log('\n🎉 Setup completed successfully!', 'green')
    log('=' * 50, 'green')
    
    log(`\n📋 Project Details:`, 'cyan')
    log(`   Name: ${projectName}`, 'white')
    log(`   Description: ${projectDescription}`, 'white')
    log(`   Author: ${authorName}`, 'white')
    if (authorEmail) log(`   Email: ${authorEmail}`, 'white')
    if (gitRepo) log(`   Repository: ${gitRepo}`, 'white')
    log(`   API URL: ${apiUrl}`, 'white')

    log('\n🚀 Next Steps:', 'yellow')
    log('   1. npm install          # Install dependencies', 'white')
    log('   2. npm run dev          # Start development server', 'white')
    log('   3. npm run build        # Build for production', 'white')
    log('   4. npm run test         # Run tests', 'white')

    log('\n📚 Useful Commands:', 'yellow')
    log('   npm run lint            # Check code quality', 'white')
    log('   npm run format          # Format code', 'white')
    log('   npm run type-check      # Check TypeScript', 'white')

    log('\n💡 Tips:', 'magenta')
    log('   - Update .env with your API configuration', 'white')
    log('   - Customize src/styles/theme.ts for your brand', 'white')
    log('   - Add your components to src/components/', 'white')
    log('   - Configure your API endpoints in src/services/', 'white')

    log('\n📖 Documentation:', 'blue')
    log('   - Check README.md for detailed setup instructions', 'white')
    log('   - Review src/ directory structure', 'white')
    log('   - Explore example components and hooks', 'white')

    log('\n✨ Happy coding!', 'green')

  } catch (error) {
    log(`\n❌ Setup failed: ${error.message}`, 'red')
    process.exit(1)
  }

  rl.close()
}

// Run setup if this file is executed directly
if (require.main === module) {
  setupProject().catch(error => {
    log(`\n❌ Setup failed: ${error.message}`, 'red')
    process.exit(1)
  })
}

module.exports = { setupProject }