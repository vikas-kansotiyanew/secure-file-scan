# 🔐 Secure File Scanner Dashboard

A full-stack application that allows users to upload files and scans them asynchronously for malware. Built with Node.js, TypeScript, MongoDB, RabbitMQ, and React.

---

## 🚀 Features

- Upload support for PDF, DOCX, JPG, and PNG files (max 5MB)
- Simulated background malware scanning (2–5 sec delay)
- Scans for malicious patterns like `rm -rf`, `bitcoin`, `eval`
- Real-time dashboard with auto-refresh (every 5 seconds)
- Status indicators: Pending, Clean, Infected

---

## ⚙️ Tech Stack

- **Frontend**: React / Next.js
- **Backend**: Node.js (TypeScript), Express.js
- **Database**: MongoDB (Atlas/local)
- **Queue**: RabbitMQ (Docker)

---

## 📦 Installation & Setup

### 1. Clone the Repository
```bash
git clone https://github.com/yourusername/secure-file-scanner.git
cd secure-file-scanner
2. Install Dependencies
bash
Copy code
cd backend && npm install
cd ../frontend && npm install
3. Configure Environment
Create .env in the backend folder:

env
Copy code
MONGO_URI=mongodb://localhost:27017/file-scanner
RABBITMQ_URI=amqp://localhost
PORT=5000
▶️ Running the Application
1. Start RabbitMQ via Docker
bash
Copy code
docker start rabbitmq
(or run the image if not created yet)

2. Start Backend
bash
Copy code
cd backend
npm run dev
3. Start Frontend
bash
Copy code
cd frontend
npm run dev
4. Start Worker Process
bash
Copy code
cd backend
npm run worker
🧪 How Scanning Works
User uploads file via frontend.

File metadata is stored in MongoDB.

A scanning job is added to RabbitMQ queue.

Worker simulates 2–5 sec delay.

If malicious patterns are found → Infected, else → Clean.

MongoDB is updated and dashboard reflects status live.

🛠 Troubleshooting
RabbitMQ errors? Make sure the Docker container is running.

MongoDB issues? Confirm your MONGO_URI is correct.

Uploads not working? Check if uploads/ directory is writable.

Worker not scanning? Make sure npm run worker is running.

📄 Submission Info
This project was built for the CyberXplore Developer Challenge.

✅ Includes:

Full-stack app with queue-based scanning

MongoDB metadata persistence

Real-time dashboard with scanning results

Clear documentation for setup and simulation

