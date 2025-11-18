# 🎰 WiseXBet Casino

A modern, fully functional demo casino web application built with React and Docker. Features a beautiful UI with authentication, multiple game categories, and a point-based gaming system.

![WiseXBet Casino](https://img.shields.io/badge/React-18.2.0-blue) ![Docker](https://img.shields.io/badge/Docker-Enabled-brightgreen) ![Tailwind CSS](https://img.shields.io/badge/Tailwind-3.3.0-06B6D4)

---

## ✨ Features

- 🔐 **Authentication System** - Login and Sign Up functionality
- 🎮 **12 Unique Casino Games** - Slots, Card Games, Dice Games, and Live Casino
- 💰 **Points System** - Start with 10,000 demo points
- 🏆 **Real-time Balance Tracking** - Win or lose points with each game
- 📱 **Responsive Design** - Works on desktop, tablet, and mobile
- 🎨 **Modern UI** - Built with Tailwind CSS and Lucide icons
- 🐳 **Docker Ready** - Easy deployment with Docker Compose

---

## 🎯 Game Categories

- **Slots** - Mega Fortune, Diamond Slots, Golden Spin
- **Card Games** - Blackjack Pro, Poker Master, Texas Hold'em
- **Dice Games** - Lucky Dice, Craps Fever, Sic Bo
- **Live Casino** - Roulette Royale, Baccarat Live, Live Dealer VIP

---

## 🚀 Quick Start

### Prerequisites

- Docker Desktop installed and running
- Git (optional, for cloning)

### Installation

1. **Clone or download the project**
```bash
git clone <your-repo-url>
cd wisexbet-casino
```

2. **Ensure proper file structure**
```
wisexbet-casino/
├── Dockerfile
├── docker-compose.yml
├── .dockerignore
├── package.json
├── tailwind.config.js
├── postcss.config.js
├── README.md
├── public/
│   └── index.html
└── src/
    ├── App.jsx         # Note: Capital 'A'
    ├── index.js
    └── index.css
```

3. **Build and run with Docker**
```bash
docker-compose up --build
```

4. **Access the application**
```
http://localhost:3000
```

---

## 🎮 How to Use

1. **Login or Sign Up**
   - Enter any email and password to create an account
   - Or use the Sign Up tab to create a new account with a username

2. **Play Games**
   - Browse games by category (All, Slots, Cards, Dice, Live Casino)
   - Click on any game card to play
   - Win or lose points randomly (it's a demo!)

3. **Track Your Progress**
   - View your balance in the header
   - See your username displayed
   - Logout when done

---

## 🛠️ Docker Commands

```bash
# Start the application
docker-compose up

# Start with rebuild
docker-compose up --build

# Stop the application
docker-compose down

# Stop and remove volumes
docker-compose down -v

# View logs
docker-compose logs -f

# Rebuild without cache
docker-compose build --no-cache
```

---

## 🔧 Development

The application uses hot-reload, so any changes you make to the source files will automatically refresh in the browser.

### Project Structure

- **`src/App.jsx`** - Main React component with all casino logic
- **`src/index.js`** - React entry point
- **`src/index.css`** - Global styles and Tailwind directives
- **`public/index.html`** - HTML template
- **`tailwind.config.js`** - Tailwind CSS configuration
- **`postcss.config.js`** - PostCSS configuration for Tailwind

### Technologies Used

- **React 18.2.0** - UI framework
- **Tailwind CSS 3.3.0** - Utility-first CSS framework
- **Lucide React 0.263.1** - Icon library
- **Docker** - Containerization
- **Node.js 18 Alpine** - Runtime environment

---

## 🎨 Customization

### Change Port

Edit `docker-compose.yml`:
```yaml
ports:
  - "8080:3000"  # Change 8080 to your preferred port
```

### Modify Games

Edit `src/App.jsx` and update the `games` array:
```javascript
const games = [
  { 
    id: 13, 
    name: 'Your Game Name', 
    category: 'slots', 
    image: '🎲', 
    color: 'from-blue-500 to-green-500' 
  },
  // Add more games...
];
```

### Change Starting Balance

Edit `src/App.jsx`:
```javascript
const [balance, setBalance] = useState(50000); // Change from 10000
```

---

## 🐛 Troubleshooting

### Issue: "Module not found: Error: Can't resolve './App'"

**Solution:** Ensure the file is named `App.jsx` with a capital 'A'
```bash
cd src
mv app.jsx App.jsx  # Rename if needed
```

### Issue: Styles not loading

**Solution:** Make sure Tailwind is properly configured
```bash
# Check these files exist:
# - tailwind.config.js
# - postcss.config.js
# - src/index.css has @tailwind directives

docker-compose down
docker-compose up --build
```

### Issue: Container won't start

**Solution:** Remove old containers and volumes
```bash
docker-compose down -v
docker system prune -a  # Warning: removes all unused Docker data
docker-compose up --build
```

### Issue: Port 3000 already in use

**Solution:** Change the port in `docker-compose.yml` or stop the conflicting service
```bash
# Find what's using port 3000
sudo lsof -i :3000
# Kill the process or change the port in docker-compose.yml
```

---

## 📝 License

This is a demo project for educational purposes. Feel free to use and modify as needed.

---

## 🤝 Contributing

This is a demo project, but if you'd like to add features:

1. Fork the project
2. Create a feature branch (`git checkout -b feature/AmazingFeature`)
3. Commit your changes (`git commit -m 'Add some AmazingFeature'`)
4. Push to the branch (`git push origin feature/AmazingFeature`)
5. Open a Pull Request

---

## 🎉 Features to Add

Some ideas for future enhancements:

- [ ] Backend API for real user management
- [ ] Database integration (PostgreSQL/MongoDB)
- [ ] Real game implementations (not just random win/lose)
- [ ] Leaderboard system
- [ ] User profiles with stats
- [ ] Sound effects and animations
- [ ] Multi-language support
- [ ] Dark/Light theme toggle
- [ ] Transaction history
- [ ] Achievement system

---

## 📧 Contact

Project Link: [https://github.com/yourusername/wisexbet-casino](https://github.com/yourusername/wisexbet-casino)

---

## 🎰 Demo

**Default Credentials:**
- You can use any email/password combination to login
- The authentication is frontend-only (no backend validation)
- Perfect for testing and demonstration purposes

**Starting Points:** 10,000 demo points

**Win Range:** 100-600 points per game

**Enjoy the casino! 🎲🃏🎰**