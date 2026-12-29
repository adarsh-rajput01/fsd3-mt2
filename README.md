# Campus Lost and Found Portal

Full Stack Development – MT2 Practical Examination project built with **React.js (Vite)**, **Node.js**, **Express.js**, **MongoDB**, and **Mongoose**.

**Submitted by:** Adarsh  
**Roll Number:** `2500320100058`

## Live Deployment
- **Frontend (Live App):** https://fsd3-mt2-frontend-v0by.onrender.com
- **Backend API:** https://fsd3-mt2-backend-hdt7.onrender.com
- **GitHub Repository:** https://github.com/adarsh-rajput01/fsd3-mt2

---

## Features

1. **Dashboard (`/`)**
   - Displays total reports, lost items, found items, open reports, and returned items fetched from MongoDB.
   - Shows the most recent item reports with quick links to details.
2. **Report Item (`/report`)**
   - Form to report a lost or found item with full validation.
   - Report types: `Lost`, `Found`.
   - Categories: `Electronics`, `ID Card`, `Books`, `Bags`, `Accessories`, `Other`.
   - New reports are automatically saved with initial status `Open`.
3. **Browse Items (`/browse`)**
   - Displays all reported items.
   - Search items by item name.
   - Filter by report type (`Lost` / `Found`) and category.
   - Delete an item report directly.
4. **Item Details (`/items/:id`)**
   - Displays complete item and reporter contact details.
   - Update status to `Claimed`, `Returned`, or `Open`.
   - Permanently delete the report.

---

## Folder Structure

```text
fsd3-mt2/
├── frontend/
│   ├── public/
│   ├── src/
│   │   ├── components/
│   │   │   ├── Footer.jsx
│   │   │   ├── ItemForm.jsx
│   │   │   ├── ItemList.jsx
│   │   │   ├── Navbar.jsx
│   │   │   └── StatusBadge.jsx
│   │   ├── pages/
│   │   │   ├── BrowseItems.jsx
│   │   │   ├── Dashboard.jsx
│   │   │   ├── ItemDetails.jsx
│   │   │   └── ReportItem.jsx
│   │   ├── services/
│   │   │   ├── dashboard.service.js
│   │   │   └── item.service.js
│   │   ├── App.jsx
│   │   ├── index.css
│   │   └── main.jsx
│   ├── .env.example
│   ├── index.html
│   ├── package.json
│   └── vite.config.js
├── backend/
│   ├── config/
│   │   └── db.js
│   ├── controllers/
│   │   ├── dashboard.controller.js
│   │   └── item.controller.js
│   ├── models/
│   │   └── Item.js
│   ├── routes/
│   │   ├── dashboard.routes.js
│   │   └── item.routes.js
│   ├── .env.example
│   ├── .gitignore
│   ├── package.json
│   └── server.js
├── .gitignore
└── README.md
```

---

## Database Schema

- **Database Name:** `CampusLostFoundDB`
- **Collection Name:** `items`
- **Timestamps:** `true` (`createdAt`, `updatedAt`)

| Field | Type | Constraints |
| --- | --- | --- |
| `itemName` | String | Required |
| `description` | String | Required |
| `reportType` | String | Required, enum: `Lost`, `Found` |
| `category` | String | Required, enum: `Electronics`, `ID Card`, `Books`, `Bags`, `Accessories`, `Other` |
| `location` | String | Required |
| `reportDate` | Date | Required |
| `studentName` | String | Required |
| `rollNumber` | String | Required |
| `contactEmail` | String | Required, valid email |
| `status` | String | Enum: `Open`, `Claimed`, `Returned`, default: `Open` |

---

## REST API Endpoints

| Method | Endpoint | Description |
| --- | --- | --- |
| `POST` | `/api/items` | Create a lost/found item report |
| `GET` | `/api/items` | Get all item reports (supports `search`, `reportType`, `category`, `status` query params) |
| `GET` | `/api/items/:id` | Get item report details |
| `PUT` | `/api/items/:id` | Update item details or status |
| `DELETE` | `/api/items/:id` | Delete an item report |
| `GET` | `/api/dashboard` | Get dashboard statistics (`totalReports`, `totalLost`, `totalFound`, `totalOpen`, `totalClaimed`, `totalReturned`) |

---

## Local Setup & Execution

### Prerequisites
- Node.js (v18+ recommended)
- MongoDB (local MongoDB server or MongoDB Atlas connection URI)

### 1. Backend Setup
```bash
cd backend
npm install
```

Create a `.env` file in `backend/` based on `.env.example`:
```env
PORT=5000
MONGO_URI=mongodb://127.0.0.1:27017/CampusLostFoundDB
CLIENT_URL=http://localhost:5173
```

Start the backend server:
```bash
npm run dev
# or
npm start
```
The API will run at `http://localhost:5000`.

### 2. Frontend Setup
Open a new terminal:
```bash
cd frontend
npm install
```

Create a `.env` file in `frontend/` based on `.env.example` (optional for local dev; defaults to `http://localhost:5000/api`):
```env
VITE_API_URL=http://localhost:5000/api
```

Start the frontend development server:
```bash
npm run dev
```
Open `http://localhost:5173` in your browser.

---

## Deployment Notes (Render)
- **Backend (Web Service):** Root directory `backend`, Build command `npm install`, Start command `npm start`. Set environment variables `MONGO_URI` and `CLIENT_URL`.
- **Frontend (Static Site):** Root directory `frontend`, Build command `npm install && npm run build`, Publish directory `dist`. Set environment variable `VITE_API_URL` to your deployed backend URL ending in `/api`.
