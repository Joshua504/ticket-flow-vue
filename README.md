# Ticket Flow Vue

A modern, responsive ticket management system built with Vue 3 and Vite. This application provides a complete CRUD interface for managing support tickets with user authentication, real-time validation, and a clean, mobile-first design.

## ✨ Features

### 🔐 Authentication
- User registration and login
- Secure session management with localStorage
- Automatic logout on session expiry
- Protected routes with authentication guards

### 📋 Ticket Management
- **Create**: Add new tickets with validation
- **Read**: View all tickets in a card-based layout
- **Update**: Edit existing ticket details
- **Delete**: Remove tickets with confirmation prompts

### 🎨 User Experience
- Fully responsive design (mobile, tablet, desktop)
- Real-time form validation with inline error messages
- Toast notifications for success/error feedback
- Status-based color coding (Open, In Progress, Closed)
- Priority indicators (Low, Medium, High)

### 📊 Dashboard
- Overview statistics (total, open, resolved tickets)
- Quick navigation to ticket management
- Clean, intuitive interface

## 🛠️ Tech Stack

- **Frontend**: Vue 3 (Composition API)
- **Build Tool**: Vite
- **Styling**: SCSS with CSS Modules
- **Routing**: Vue Router 4
- **State Management**: Vue 3 Reactivity (no external store)
- **Icons/Graphics**: Custom SVG and background images

## 📁 Project Structure

```
ticket-flow-vue/
├── public/
│   └── assets/          # Static assets (images, icons)
├── src/
│   ├── components/      # Reusable Vue components
│   │   ├── Logincomp.vue
│   │   ├── Signupcomp.vue
│   │   └── Toast.vue
│   ├── pages/           # Page components
│   │   ├── Login.vue
│   │   ├── Dashboard.vue
│   │   └── TicketManagement.vue
│   ├── router/          # Vue Router configuration
│   ├── styles/          # SCSS styles and variables
│   │   ├── _mixins.scss
│   │   ├── _variables.scss
│   │   └── [component].module.scss
│   ├── utils/           # Utility functions
│   │   └── auth.js      # Authentication helpers
│   └── assets/          # Imported assets
├── index.html
├── vite.config.js
└── package.json
```

## 🚀 Getting Started

### Prerequisites

- Node.js (version 20.19.0 or higher, or 22.12.0+)
- npm or yarn

### Installation

1. Clone the repository:
```bash
git clone <repository-url>
cd ticket-flow-vue
```

2. Install dependencies:
```bash
npm install
```

3. Start the development server:
```bash
npm run dev
```

4. Open your browser and navigate to `http://localhost:5173`

### Build for Production

```bash
npm run build
```

### Preview Production Build

```bash
npm run preview
```

## 📱 Usage

1. **Registration**: Create a new account using the signup form
2. **Login**: Access your account with email and password
3. **Dashboard**: View ticket statistics and navigate to management
4. **Ticket Management**:
   - Click "Create New Ticket" to add new tickets
   - Fill in title (required), description, priority, and status
   - Use the Edit/Delete buttons on existing tickets
   - All changes are saved automatically to localStorage

## 🎯 Key Components

### Authentication System
- Secure user registration and login
- Session persistence with expiration
- Automatic redirects for protected routes

### Form Validation
- Real-time validation for all inputs
- Required field checking
- Email format validation
- Password strength requirements

### Responsive Design
- Mobile-first approach with SCSS mixins
- Adaptive layouts for all screen sizes
- Touch-friendly interface elements

## 🔧 Development

### Recommended IDE Setup

[VS Code](https://code.visualstudio.com/) + [Vue (Official)](https://marketplace.visualstudio.com/items?itemName=Vue.volar) (and disable Vetur).

### Browser Setup

- **Chromium-based browsers**:
  - [Vue.js devtools](https://chromewebstore.google.com/detail/vuejs-devtools/nhdogjmejiglipccpnnnanhbledajbpd)
  - [Turn on Custom Object Formatter](http://bit.ly/object-formatters)
- **Firefox**:
  - [Vue.js devtools](https://addons.mozilla.org/en-US/firefox/addon/vue-js-devtools/)
  - [Custom Object Formatter](https://fxdx.dev/firefox-devtools-custom-object-formatters/)

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

## 📄 License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

## 🙏 Acknowledgments

- Built with [Vue 3](https://vuejs.org/) and [Vite](https://vite.dev/)
- Styled with [SCSS](https://sass-lang.com/)
- Icons and graphics from custom assets
