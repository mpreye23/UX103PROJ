# 🦅 HelloHawk

**Discover clubs & events at Wilfrid Laurier University**

HelloHawk is a modern mobile-first web application designed specifically for Laurier students to discover student clubs, find exciting events, and connect with the campus community.

## 🌟 Features

### 📱 **Mobile-First Design**
- Responsive design optimized for mobile devices
- Native app-like experience with smooth navigation
- Touch-friendly interface with intuitive gestures

### 🎯 **Club Discovery**
- Browse clubs by category (Academic, Sports, Social, Arts, Tech, Service)
- Smart search functionality
- Detailed club profiles with member counts
- One-click join functionality
- Visual club cards with custom icons

### 📅 **Event Management**
- Comprehensive event listings with filters
- RSVP functionality with attendance tracking
- Real-time availability status (Available, Almost Full, Full)
- Event categories and detailed descriptions
- Calendar integration capabilities

### 👤 **User Profiles**
- Personalized profile management
- Track joined clubs and roles
- Manage event RSVPs and notifications
- Customizable interests and preferences
- Activity statistics and engagement metrics

### 🎨 **Modern UI/UX**
- Clean, student-friendly design
- Consistent brand identity with custom color palette
- Smooth animations and transitions
- Accessibility-focused development
- Dark/light mode support (coming soon)

## 🚀 Live Demo

**🌐 [View Live App](https://2fb698c6d1b84aaf9ab212b9c0bf096e-dd2a391bd0044b799d861c1b3.fly.dev/)**

## 📸 Screenshots

### Welcome Screen
The welcoming entry point with HelloHawk branding and quick actions.

### Home Feed
Personalized feed showing upcoming events and recent club posts.

### Club Discovery
Browse and search for clubs with advanced filtering options.

### Events Page
Comprehensive event listings with RSVP management.

### Profile Management
User dashboard for managing clubs, events, and preferences.

## 🛠️ Tech Stack

### Frontend
- **React 18** - Modern React with hooks and context
- **TypeScript** - Type-safe development
- **Vite** - Fast build tool and dev server
- **React Router 6** - Client-side routing
- **Tailwind CSS 3** - Utility-first CSS framework
- **Radix UI** - Accessible component library
- **Lucide React** - Beautiful icon library

### Backend
- **Express.js** - Node.js web framework
- **TypeScript** - Full-stack type safety
- **Zod** - Schema validation

### Development Tools
- **Vitest** - Fast unit testing
- **ESLint** - Code linting
- **Prettier** - Code formatting
- **PostCSS** - CSS processing

## 🚀 Getting Started

### Prerequisites
- Node.js 16+ and npm
- Git (optional)

### Installation

1. **Clone the repository**
   ```bash
   git clone https://github.com/yourusername/hellohawk-laurier.git
   cd hellohawk-laurier
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Start development server**
   ```bash
   npm run dev
   ```

4. **Open your browser**
   Navigate to `http://localhost:8080`

### Available Scripts

```bash
npm run dev        # Start development server (client + server)
npm run build      # Build for production
npm run start      # Start production server
npm run typecheck  # Run TypeScript checks
npm test          # Run test suite
npm run format.fix # Format code with Prettier
```

## 📁 Project Structure

```
hellohawk-laurier/
├── client/                 # React frontend
│   ├── components/ui/      # Reusable UI components
│   ├── pages/             # Route components
│   │   ├── Welcome.tsx    # Landing page
│   │   ├── Home.tsx       # Main feed
│   │   ├── Discover.tsx   # Club discovery
│   │   ├── Events.tsx     # Event listings
│   │   └── Profile.tsx    # User profile
│   ├── lib/               # Utilities and helpers
│   ├── App.tsx            # Main app component
│   └── global.css         # Global styles and theme
├── server/                 # Express backend
│   ├── routes/            # API route handlers
│   └── index.ts           # Server setup
├── shared/                 # Shared types and interfaces
├── public/                 # Static assets
└── package.json           # Dependencies and scripts
```

## 🎨 Design System

### Color Palette
- **Primary (Hawk)**: Indigo-based blues (#6366F1)
- **Secondary (Gold)**: Warm golds (#F59E0B) 
- **Neutrals**: Slate grays for text and backgrounds
- **Status Colors**: Green (success), Red (destructive), Orange (warning)

### Typography
- **Font**: System font stack for optimal performance
- **Scale**: Tailwind's default type scale
- **Weights**: Regular (400), Medium (500), Semibold (600), Bold (700)

## 🌐 Deployment

### Option 1: Netlify (Recommended)
1. Connect your GitHub repository to Netlify
2. Set build command: `npm run build`
3. Set publish directory: `dist/spa`
4. Deploy automatically on push

### Option 2: Vercel
1. Import project from GitHub to Vercel
2. Configure build settings (auto-detected)
3. Deploy with custom domain support

### Option 3: Traditional Hosting
1. Run `npm run build`
2. Upload `dist/spa` folder to web server
3. Configure server for SPA routing

## 🤝 Contributing

We welcome contributions from the Laurier community!

### Development Guidelines
1. Fork the repository
2. Create a feature branch (`git checkout -b feature/amazing-feature`)
3. Make your changes following our coding standards
4. Add tests for new functionality
5. Commit changes (`git commit -m 'Add amazing feature'`)
6. Push to branch (`git push origin feature/amazing-feature`)
7. Open a Pull Request

### Code Standards
- Follow TypeScript best practices
- Use Tailwind CSS for styling
- Write accessible components
- Add proper error handling
- Include unit tests for new features

## 🐛 Issues & Support

Found a bug or have a feature request?

1. **Check existing issues** on GitHub
2. **Create a new issue** with detailed description
3. **Include steps to reproduce** for bugs
4. **Add screenshots** if applicable

## 📄 License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

## 🎓 About

HelloHawk was created to enhance the student experience at Wilfrid Laurier University by making it easier to discover clubs, find events, and connect with the campus community.

### Built for Students, by Students
- **Mobile-optimized** for on-the-go access
- **Fast and reliable** campus network friendly
- **Accessible** to all students
- **Privacy-focused** data handling

---

**Made with ❤️ for Wilfrid Laurier University students**

## 🔗 Links

-
- [GitHub Repository](https://github.com/yourusername/hellohawk-laurier)
- 
---

*Last updated: $(date)*
