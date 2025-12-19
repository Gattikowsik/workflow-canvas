# Workflow Canvas Application

A modern, interactive 2D workflow builder application built with React and Vite. Features a drag-and-drop canvas with connectable nodes, similar to tools like n8n or LangFlow.

## 🚀 Features

### Authentication
- Clean login and sign-up interface
- Form validation (email format, required fields)
- Mock authentication with localStorage
- Protected routes

### Workflow Canvas
- **Draggable Nodes**: Create and move nodes freely on the canvas
- **Connection System**: Connect nodes via input/output ports
- **Visual Feedback**: Hover effects, connection previews, and smooth animations
- **Node Management**: Add and delete nodes dynamically
- **Connection Management**: Create and remove connections between nodes
- **Responsive Design**: Modern, clean UI with gradient backgrounds

## 🛠️ Tech Stack

- **React 18** - UI framework
- **Vite** - Build tool and dev server
- **React Router** - Client-side routing
- **CSS3** - Styling with modern features
- **SVG** - Connection line rendering

## 📦 Installation

1. Clone the repository:
```bash
git clone https://github.com/Gattikowsik/Demanual-AI---Assignment.git
cd Demanual-Assignment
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

## 🏗️ Project Structure

```
src/
├── components/
│   ├── Auth/
│   │   ├── Login.jsx          # Login form component
│   │   ├── Signup.jsx         # Signup form component
│   │   └── Auth.css           # Auth styling
│   └── Workflow/
│       ├── Canvas.jsx         # Main canvas container
│       ├── Node.jsx           # Draggable node component
│       ├── Port.jsx           # Connection port component
│       ├── Connection.jsx     # SVG connection line component
│       └── *.css              # Component styles
├── pages/
│   ├── AuthPage.jsx           # Authentication page
│   ├── WorkflowPage.jsx       # Workflow builder page
│   └── *.css                  # Page styles
├── App.jsx                    # Root component with routing
├── main.jsx                   # Application entry point
└── index.css                  # Global styles
```

## 🎯 Usage

### Authentication
1. Open the application
2. Toggle between Login and Sign Up
3. Enter email and password (mock auth - any valid email works)
4. Click Login/Sign Up to access the workflow canvas

### Building Workflows
1. Click **"+ Add Node"** to create a new node
2. **Drag nodes** to position them on the canvas
3. Click an **output port** (right side, orange) on any node
4. Click an **input port** (left side, green) on another node to create a connection
5. **Hover over connections** to see the delete button
6. Click the **×** button on nodes or connections to delete them

## 🎨 Design Features

- **Grid Background**: Visual guide for node placement
- **Curved Connections**: Smooth Bezier curves for connection lines
- **Gradient UI**: Modern gradient backgrounds and buttons
- **Hover Effects**: Interactive feedback on all interactive elements
- **Color Coding**: 
  - Input ports: Green
  - Output ports: Orange
  - Connections: Purple gradient

## 📱 Browser Support

- Chrome (recommended)
- Firefox
- Safari
- Edge

## 🚢 Deployment

Build for production:
```bash
npm run build
```

Preview production build:
```bash
npm run preview
```

The app is ready to deploy on Vercel, Netlify, or any static hosting service.

## 🔐 Security Note

This application uses **mock authentication** for demonstration purposes. In a production environment:
- Implement proper backend authentication
- Use secure password hashing
- Implement JWT or session-based auth
- Add HTTPS
- Implement proper validation and sanitization

## 📝 License

This project is built as a recruitment assignment.

## 👤 Author

**Gattikowsik**
- GitHub: [@Gattikowsik](https://github.com/Gattikowsik)

## 🙏 Acknowledgments

- Inspired by n8n and LangFlow
- Built with React and Vite
- Designed for modern web browsers
