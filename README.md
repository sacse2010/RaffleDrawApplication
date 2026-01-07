# RaffleDrawApplication

▶️ How to Run the Application from GitHub
✅ Prerequisites
Make sure the following are installed:

Node.js v18+

npm

Git

Check:

bash
Copy code
node -v
npm -v
git --version

#
📥 Step 1: Clone the Repository
bash
Copy code
git clone https://github.com/sacse2010/RaffleDrawApplication
cd raffle-draw-app

#
⚙️ Step 2: Run the Backend
2.1 Install backend dependencies
bash
Copy code
cd backend
npm install
2.2 Generate fake CSV data (50,000 rows)
bash
Copy code
node src/data.generator.js
This generates:

bash
Copy code
backend/uploads/data.csv
💡 You can generate 1,000,000+ rows by changing the rows variable in data.generator.js.

2.3 Start backend server
bash
Copy code
node src/app.js
Expected output:

nginx
Copy code
Backend running on http://localhost:3001
Leave this terminal running.

#
🎨 Step 3: Run the Frontend
Open a new terminal:

bash
Copy code
cd frontend
npm install
npm run dev
Expected output:

arduino
Copy code
Local: http://localhost:5173
Open the URL in your browser.

🖱️ Step 4: Use the Application
Open http://localhost:5173

Click Draw Winner

The system:

Streams the CSV file

Randomly selects a winner

Displays the winner and total entries

📊 Example Output
json
Copy code
{
  "winner": "REM48721",
  "totalEntries": 50000
}