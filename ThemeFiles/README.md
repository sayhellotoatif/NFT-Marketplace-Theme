# NFT Marketplace Theme

A modern, responsive NFT marketplace dashboard built with React, Vite, and Tailwind CSS. This theme features a clean, professional design with interactive components and smooth animations.

![NFT Marketplace Preview](preview.png)

## 🚀 Features

- **Modern Design**: Clean, professional NFT marketplace interface
- **Fully Responsive**: Works perfectly on desktop, tablet, and mobile devices
- **Interactive Components**: Modals, dropdowns, hover effects, and animations
- **Sample Data**: Pre-populated with realistic NFT marketplace data
- **Customizable**: Easy to modify colors, layout, and components
- **Performance Optimized**: Built with Vite for fast development and optimized builds
- **Accessible**: ARIA labels and keyboard navigation support

## 🛠️ Tech Stack

- **React 18** - Modern React with hooks
- **Vite 4** - Fast build tool and dev server
- **Tailwind CSS 3** - Utility-first CSS framework
- **Lucide React** - Beautiful, customizable icons
- **PostCSS** - CSS processing with autoprefixer

## 📋 Requirements

- Node.js 16.0 or higher
- npm 7.0 or higher

## 🔧 Installation

1. **Download and extract** all theme files to your project folder
2. **Navigate to the project directory**:
   ```bash
   cd your-project-folder
   ```
3. **Install dependencies**:
   ```bash
   npm install
   ```
4. **Start the development server**:
   ```bash
   npm run dev
   ```
5. **Open your browser** and visit `http://localhost:5173`

## 📦 Build for Production

```bash
# Create optimized build
npm run build

# Preview the build
npm run preview
```

## 🎨 Customization

### Colors
Edit the color palette in `tailwind.config.js`:
```javascript
colors: {
  primary: '#0C66EE',           // Main blue color
  'primary-light': '#D6E5FF',  // Light blue backgrounds
  'primary-accent': '#52B788', // Green accent (charts)
  // ... more colors
}
```

### Layout
- **Components**: Modify React components in `src/components/nft/`
- **Pages**: Update page layouts in `src/app/`
- **Styles**: Add custom CSS in `src/components/nft/GlobalStyles.jsx`

### Content
- **Sample Data**: Replace sample data directly in component files
- **Images**: Add your images to the `public/` directory
- **Icons**: All icons use Lucide React - easily replaceable

## 📁 Project Structure

```
src/
├── app/                    # Page routes
│   ├── download/          # Download page
│   ├── layout.jsx         # Root layout
│   └── page.jsx           # Homepage
├── components/            # React components
│   └── nft/              # NFT-specific components
│       ├── NFTDashboard.jsx    # Main dashboard
│       ├── Header.jsx          # Top navigation
│       ├── LeftSidebar.jsx     # Icon navigation
│       ├── RightSidebar.jsx    # Finance & history
│       ├── MainContent.jsx     # Hero & NFT grid
│       ├── NFTCard.jsx         # Individual NFT cards
│       ├── FinanceCard.jsx     # Finance chart card
│       ├── ConnectWalletModal.jsx
│       ├── NotificationDropdown.jsx
│       └── GlobalStyles.jsx    # CSS animations
└── utils/                 # Utility functions
```

## 🎯 Key Components

### Main Dashboard
- **NFTDashboard**: Container for the entire dashboard
- **Header**: Logo, navigation, search, and user controls
- **LeftSidebar**: Vertical icon navigation menu
- **RightSidebar**: Finance card, featured creators, history

### Interactive Elements
- **ConnectWalletModal**: Wallet connection interface
- **NotificationDropdown**: Notification list with badges
- **NFTCard**: Interactive NFT display cards
- **FinanceCard**: Animated chart with currency switching

## 🌐 Browser Support

- Chrome 90+
- Firefox 88+
- Safari 14+
- Edge 90+

## 📱 Responsive Breakpoints

- **Mobile**: < 640px (Single column layout)
- **Tablet**: 640px - 1023px (Two column layout)
- **Desktop**: 1024px+ (Full three column layout)

## 🎨 Design System

### Typography
- **Display**: 48px, bold (Hero headings)
- **H2**: 24px, bold (Section headings)
- **H3**: 18px, semibold (Card titles)
- **Body**: 14px, regular (Main content)
- **Caption**: 12px, regular (Secondary info)

### Spacing Scale
Uses 8px base unit: 4px, 8px, 12px, 16px, 24px, 32px, 48px

### Border Radius
- **Cards**: 16px
- **Main containers**: 24px
- **Buttons**: 12px (rounded) or 999px (pills)

## 🔧 Available Scripts

- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm run preview` - Preview production build
- `npm run lint` - Run ESLint

## 📄 License

MIT License - Feel free to use this theme for personal and commercial projects.

## 🤝 Support

If you encounter any issues:
1. Check the browser console for errors
2. Ensure all dependencies are installed (`npm install`)
3. Verify Node.js version (16+)
4. Check that all files are in the correct directory structure

## 🎉 What's Included

- ✅ Complete NFT marketplace dashboard
- ✅ Responsive design system
- ✅ Interactive modals and dropdowns
- ✅ Sample data and realistic content
- ✅ Smooth hover animations
- ✅ Modern React best practices
- ✅ Production-ready build configuration
- ✅ Accessibility features
- ✅ Clean, maintainable code structure

---

**Happy coding!** 🚀 Create something amazing with this NFT marketplace theme.