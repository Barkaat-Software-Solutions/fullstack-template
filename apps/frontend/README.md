# React Dashboard Template

A comprehensive React dashboard template featuring a collapsible sidebar navigation, modern UI components, charts, and admin panel functionality. Built with TypeScript, Material-UI, Redux Toolkit, and Vite for optimal developer experience and performance.

## ✨ Features

### 🎨 **Modern Dashboard Design**
- Responsive sidebar navigation with collapsible menu
- Clean and modern Material-UI components
- Dark/Light theme toggle with persistent preferences
- Mobile-responsive drawer navigation
- Professional topbar with user menu and notifications

### 📊 **Rich Data Visualization**
- Multiple chart types using Recharts and ApexCharts
- Interactive dashboards with real-time data
- Analytics page with comprehensive metrics
- Data grid with sorting, filtering, and pagination
- Beautiful statistical cards and widgets

### 👥 **User Management**
- Complete user management interface
- User profiles with role-based access
- Advanced data grid with CRUD operations
- Search and filter functionality
- User status management

### ⚙️ **Settings & Configuration**
- Comprehensive settings page with tabbed interface
- Profile management with image upload
- Security settings with 2FA options
- Notification preferences
- Appearance and localization settings

### 🔧 **Developer Experience**
- TypeScript for type safety
- Redux Toolkit for state management
- Hot module replacement with Vite
- ESLint and Prettier configuration
- Testing setup with Vitest
- Modular component architecture

## 🚀 Quick Start

### Prerequisites
- Node.js (v18.0.0 or higher)
- npm (v9.0.0 or higher)

### Installation

1. **Clone or download the template**
   ```bash
   # If using as a template, copy the folder contents
   cp -r react-dashboard-template your-project-name
   cd your-project-name
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Start the development server**
   ```bash
   npm run dev
   ```

4. **Open your browser**
   Navigate to `http://localhost:5173` to see your dashboard

### Build for Production
```bash
npm run build
npm run preview  # Preview the production build
```

## 📁 Project Structure

```
src/
├── components/           # Reusable UI components
│   ├── navigation/      # Navigation components
│   │   ├── Sidebar.tsx  # Collapsible sidebar
│   │   ├── TopBar.tsx   # Top navigation bar
│   │   └── Breadcrumbs.tsx
│   ├── common/          # Common components
│   ├── layout/          # Layout components
│   └── ui/              # UI utility components
├── layouts/             # Page layouts
│   └── DashboardLayout.tsx
├── pages/               # Page components
│   └── dashboard/       # Dashboard pages
│       ├── DashboardPage.tsx
│       ├── AnalyticsPage.tsx
│       ├── UsersPage.tsx
│       └── SettingsPage.tsx
├── config/              # Configuration files
│   └── navigation.tsx   # Navigation configuration
├── store/               # Redux store
│   ├── index.ts
│   └── slices/
│       ├── authSlice.ts
│       ├── uiSlice.ts
│       └── counterSlice.ts
├── styles/              # Styling and theming
│   └── theme.ts
├── services/            # API services
├── hooks/               # Custom React hooks
├── types/               # TypeScript type definitions
├── utils/               # Utility functions
└── assets/              # Static assets
```

## 🎯 Key Components

### Dashboard Layout
The main layout component that provides the sidebar and topbar structure:
- **Responsive design**: Automatically switches between desktop and mobile modes
- **Collapsible sidebar**: Can be collapsed to maximize content space
- **Theme integration**: Supports light/dark theme switching

### Sidebar Navigation
A feature-rich navigation component with:
- **Hierarchical menu**: Support for nested navigation items
- **Active state management**: Highlights current page
- **Collapsible sections**: Expandable menu groups
- **Smooth animations**: Framer Motion powered transitions
- **Badge support**: Display notification counts

### Data Visualization
Comprehensive charting capabilities:
- **Line charts**: Trend analysis and time series data
- **Bar charts**: Comparative data visualization
- **Pie charts**: Proportion and distribution charts
- **Area charts**: Filled trend visualizations
- **Composed charts**: Multiple chart types in one view

### User Management
Complete user administration interface:
- **Data grid**: Advanced table with sorting and filtering
- **CRUD operations**: Create, read, update, delete users
- **Role management**: User roles and permissions
- **Search functionality**: Real-time user search
- **Bulk operations**: Select and manage multiple users

## 🎨 Theming

The template includes a comprehensive theming system:

### Light Theme
- Clean, modern design with bright backgrounds
- Material-UI's default color palette
- Optimized for daylight usage

### Dark Theme
- Dark backgrounds with high contrast text
- Carefully selected colors for readability
- Reduced eye strain for low-light environments

### Theme Toggle
Users can switch between themes using:
- **TopBar toggle**: Quick theme switch in the navigation
- **Settings page**: Persistent theme preferences
- **System preference**: Auto-detect user's system theme

## 📊 Charts and Analytics

### Supported Chart Types
- **Line Charts**: Perfect for time series and trend data
- **Area Charts**: Filled line charts for emphasis
- **Bar Charts**: Ideal for categorical comparisons
- **Pie Charts**: Great for showing proportions
- **Composed Charts**: Combine multiple chart types

### Chart Libraries
- **Recharts**: Primary charting library for React
- **ApexCharts**: Advanced charting capabilities
- **React ApexCharts**: React wrapper for ApexCharts

### Data Sources
- Mock data generators for development
- Easy integration with REST APIs
- Real-time data update capabilities

## 🔧 Configuration

### Navigation Configuration
Customize the sidebar navigation in `src/config/navigation.tsx`:

```typescript
export const navigationConfig: NavigationItem[] = [
  {
    id: 'dashboard',
    title: 'Dashboard',
    path: '/dashboard',
    icon: <DashboardIcon />,
  },
  // Add more navigation items...
];
```

### Theme Customization
Modify themes in `src/styles/theme.ts`:

```typescript
export const theme = createTheme({
  palette: {
    primary: {
      main: '#1976d2', // Customize primary color
    },
    // Add more customizations...
  },
});
```

### State Management
The template uses Redux Toolkit for state management with pre-configured slices:
- **UI Slice**: Theme, sidebar, and UI state
- **Auth Slice**: Authentication state
- **Counter Slice**: Example state management

## 📱 Responsive Design

The dashboard is fully responsive and adapts to different screen sizes:

### Desktop (>= 1200px)
- Full sidebar navigation visible
- Collapsible sidebar functionality
- Multi-column layouts for optimal space usage

### Tablet (768px - 1199px)
- Sidebar automatically collapses
- Touch-friendly interface elements
- Optimized grid layouts

### Mobile (< 768px)
- Sidebar becomes a slide-out drawer
- Stacked layouts for better mobile viewing
- Touch gestures for navigation

## 🧪 Testing

The template includes a testing setup with Vitest:

```bash
# Run tests
npm run test

# Run tests with UI
npm run test:ui

# Run tests with coverage
npm run test:coverage
```

## 📦 Available Scripts

- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm run preview` - Preview production build
- `npm run lint` - Run ESLint
- `npm run lint:fix` - Fix ESLint errors
- `npm run format` - Format code with Prettier
- `npm run format:check` - Check code formatting
- `npm run type-check` - Run TypeScript type checking
- `npm run test` - Run tests
- `npm run test:ui` - Run tests with UI
- `npm run test:coverage` - Run tests with coverage

## 🛠️ Customization

### Adding New Pages
1. Create a new page component in `src/pages/dashboard/`
2. Add the route to `src/App.tsx`
3. Update navigation configuration in `src/config/navigation.tsx`

### Adding New Charts
1. Import chart components from Recharts or ApexCharts
2. Create data transformation utilities
3. Add chart configuration options
4. Implement responsive design

### Customizing Sidebar
1. Modify navigation items in `src/config/navigation.tsx`
2. Update sidebar styling in `src/components/navigation/Sidebar.tsx`
3. Add new icons and badges as needed

### Theme Modifications
1. Update color palette in `src/styles/theme.ts`
2. Modify component styling overrides
3. Add new theme variants if needed

## 📋 Dependencies

### Core Dependencies
- **React 18**: Latest React with concurrent features
- **TypeScript**: Type-safe JavaScript
- **Material-UI v5**: Modern React UI framework
- **Redux Toolkit**: Efficient Redux development
- **React Router v6**: Declarative routing
- **Framer Motion**: Animation library

### Chart Libraries
- **Recharts**: React charting library
- **ApexCharts**: Advanced charting library
- **React ApexCharts**: React wrapper for ApexCharts

### Data Grid
- **MUI X Data Grid**: Advanced data grid component

### Development Tools
- **Vite**: Fast build tool and dev server
- **ESLint**: Code linting
- **Prettier**: Code formatting
- **Vitest**: Testing framework

## 🤝 Contributing

This template is designed to be a starting point for your dashboard projects. Feel free to:

1. Fork the template for your projects
2. Customize components and styling
3. Add new features and functionality
4. Submit improvements back to the template

## 📄 License

This project is licensed under the MIT License. See the LICENSE file for details.

## 🆘 Support

For support and questions:
- Check the documentation above
- Review the component source code
- Look at the example implementations
- Search for similar issues in Material-UI documentation

## 🔄 Updates

This template is regularly updated with:
- Latest dependency versions
- New component features
- Performance improvements
- Security updates
- Best practice implementations

---

**Happy coding!** 🚀

Build amazing dashboards with this comprehensive React template. The modern architecture and rich feature set will help you create professional admin panels and data visualization applications quickly and efficiently.

