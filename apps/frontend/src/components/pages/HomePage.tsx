import React from 'react'
import {
  Box,
  Typography,
  Card,
  CardContent,
  Grid,
  Button,
  Chip,
} from '@mui/material'
import {
  Code,
  Speed,
  Security,
  Palette,
  Storage,
  CloudDone,
} from '@mui/icons-material'

import Counter from '@components/common/Counter'

const features = [
  {
    icon: <Code />,
    title: 'TypeScript Ready',
    description: 'Built with TypeScript for better development experience',
  },
  {
    icon: <Speed />,
    title: 'Vite Powered',
    description: 'Lightning fast development with Vite bundler',
  },
  {
    icon: <Palette />,
    title: 'Material-UI',
    description: 'Beautiful and responsive UI components',
  },
  {
    icon: <Storage />,
    title: 'Redux Toolkit',
    description: 'Efficient state management with Redux Toolkit',
  },
  {
    icon: <Security />,
    title: 'ESLint & Prettier',
    description: 'Code quality and formatting tools included',
  },
  {
    icon: <CloudDone />,
    title: 'CI/CD Ready',
    description: 'GitHub Actions workflow for automated testing',
  },
]

const technologies = [
  'React 18',
  'TypeScript',
  'Vite',
  'Material-UI',
  'Redux Toolkit',
  'React Router',
  'Axios',
  'ESLint',
  'Prettier',
  'Vitest',
]

const HomePage: React.FC = () => {
  return (
    <Box>
      {/* Hero Section */}
      <Box
        sx={{
          textAlign: 'center',
          py: 8,
          background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
          color: 'white',
          borderRadius: 2,
          mb: 6,
        }}
      >
        <Typography variant="h2" component="h1" gutterBottom>
          React Base Template
        </Typography>
        <Typography variant="h5" component="p" sx={{ mb: 4, opacity: 0.9 }}>
          A comprehensive starter template for modern React applications
        </Typography>
        <Button
          variant="contained"
          size="large"
          sx={{
            bgcolor: 'white',
            color: 'primary.main',
            '&:hover': { bgcolor: 'grey.100' },
          }}
        >
          Get Started
        </Button>
      </Box>

      {/* Counter Demo */}
      <Box sx={{ mb: 6 }}>
        <Typography variant="h4" component="h2" gutterBottom align="center">
          Redux Demo
        </Typography>
        <Counter />
      </Box>

      {/* Features Section */}
      <Box sx={{ mb: 6 }}>
        <Typography variant="h4" component="h2" gutterBottom align="center">
          Features
        </Typography>
        <Grid container spacing={3}>
          {features.map((feature, index) => (
            <Grid item xs={12} md={6} lg={4} key={index}>
              <Card
                sx={{
                  height: '100%',
                  display: 'flex',
                  flexDirection: 'column',
                }}
              >
                <CardContent sx={{ flexGrow: 1 }}>
                  <Box
                    sx={{
                      display: 'flex',
                      alignItems: 'center',
                      mb: 2,
                      color: 'primary.main',
                    }}
                  >
                    {feature.icon}
                    <Typography variant="h6" component="h3" sx={{ ml: 1 }}>
                      {feature.title}
                    </Typography>
                  </Box>
                  <Typography variant="body2" color="text.secondary">
                    {feature.description}
                  </Typography>
                </CardContent>
              </Card>
            </Grid>
          ))}
        </Grid>
      </Box>

      {/* Technologies Section */}
      <Box sx={{ mb: 6 }}>
        <Typography variant="h4" component="h2" gutterBottom align="center">
          Technologies Included
        </Typography>
        <Box
          sx={{
            display: 'flex',
            flexWrap: 'wrap',
            gap: 1,
            justifyContent: 'center',
          }}
        >
          {technologies.map((tech, index) => (
            <Chip
              key={index}
              label={tech}
              color="primary"
              variant="outlined"
              sx={{ m: 0.5 }}
            />
          ))}
        </Box>
      </Box>

      {/* Quick Start Section */}
      <Card sx={{ p: 4 }}>
        <Typography variant="h4" component="h2" gutterBottom align="center">
          Quick Start
        </Typography>
        <Typography variant="body1" paragraph align="center">
          Get up and running in minutes with this production-ready template
        </Typography>
        <Box
          sx={{
            bgcolor: 'grey.100',
            p: 2,
            borderRadius: 1,
            fontFamily: 'monospace',
            fontSize: '0.875rem',
            mb: 2,
          }}
        >
          <Typography component="pre">
            {`# Clone the template
git clone <repository-url>

# Install dependencies
npm install

# Start development server
npm run dev

# Build for production
npm run build`}
          </Typography>
        </Box>
        <Box sx={{ textAlign: 'center' }}>
          <Button variant="contained" size="large">
            View Documentation
          </Button>
        </Box>
      </Card>
    </Box>
  )
}

export default HomePage