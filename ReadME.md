# 🧑‍💻 User Profile Management System (MERN Stack)

A robust full-stack application enabling users to manage professional identities. Features include JWT-secured authentication, a single-profile constraint system, and dynamic skill management with image uploads.

## 🚀 Key Features

- **Secure Auth**: JWT-based Registration & Login with bcryptjs password hashing.
- **One-User-One-Profile**: Logic-gate to ensure users maintain a single, clean professional profile.
- **Media Handling**: Profile image uploads powered by Multer.
- **Skill Matrix**: Add and remove professional skills in real-time.
- **Protected Ecosystem**: Middleware-protected API routes and private frontend routing.
- **Modern UI**: Responsive design using Tailwind CSS and interactive toast notifications.

## 🛠️ Tech Stack

| Layer      | Technologies                                             |
|------------|----------------------------------------------------------|
| Frontend   | React.js, React Router, Axios, Tailwind CSS,Lucide Icons |
| Backend    | Node.js, Express.js                                      |
| Database   | MongoDB, Mongoose                                        |
| Security   | JSON Web Tokens (JWT), Bcrypt.js                         |
| Storage    | Multer (Local File Storage)                              |

⚙️ Quick Start (Local Setup)

1.Clone the Repository
Bash
git clone https://github.com/your-username/your-repo-name.git
cd your-repo-name

2.Backend Configuration
Bash
cd backend
npm install
Create a .env file in the backend folder:

Code snippet
PORT=5000
MONGO_URI=mongodb://127.0.0.1:27017/profileDB
JWT_SECRET=your_super_secret_key
Start Server: npm run dev (Runs on http://localhost:5000 )

3.Frontend Configuration
Bash
cd ../frontend
npm install
npm run dev
Start App: Open (http://localhost:5173)

🔐 Innovation & Security Highlight
The "Single-Entity" Architecture
Unlike standard CRUD apps, this system implements a relational logic in a NoSQL environment:

Data Integrity: Each profile is strictly mapped to a unique userId.

Privacy: The backend validates the JWT for every request, ensuring users can only interact with their own data.

Production Ready: This architecture mirrors professional platforms like LinkedIn, focusing on data ownership and security.

## Project Structure

Plaintext
├── backend/
│   ├── controllers/   # Logic for Auth & Profiles
│   ├── models/        # Mongoose Schemas (User, Profile)
│   ├── routes/        # Express API Endpoints
│   ├── middleware/    # JWT & Auth Guards
│   └── uploads/       # Profile Images
└── frontend/
    ├── src/
    │   ├── components/      # Login, Register, Profile
    │   └── api.js      # Axios Interceptors
    └── App.jsx

## Future Roadmap

Cloudinary Integration: For cloud-based image hosting.

Skill Progress: Visual bars to show proficiency levels.

Public Profiles: Toggle visibility for others to view profiles via unique URLs.

👨‍💻 Author

Navaneethapandian T S
