# Campus Lost and Found Portal

This is my Full Stack Development MT2 practical project. It is a simple web app where college students can report lost or found items on campus, search through reported items, and update the status when an item is claimed or returned.

**Name:** Adarsh  
**Roll No:** 2500320100058  

## Links
- Live Site: https://fsd3-mt2-frontend-v0by.onrender.com
- Backend API: https://fsd3-mt2-backend-hdt7.onrender.com
- GitHub Repo: https://github.com/adarsh-rajput01/fsd3-mt2

## Tech Used
- Frontend: React.js (Vite), React Router, Fetch API, CSS
- Backend: Node.js, Express.js
- Database: MongoDB Atlas with Mongoose

## What It Can Do
- Report a lost or found item using a form (starts with status `Open`)
- View dashboard counts (total reports, lost, found, open, returned)
- Browse all items and search by item name
- Filter items by type (`Lost` / `Found`) and category
- Open an item's detail page and change its status to `Claimed` or `Returned`
- Delete an item report

## Folder Structure
- `frontend/` - React app (`components/`, `pages/`, `services/`)
- `backend/` - Express API (`config/`, `models/`, `controllers/`, `routes/`, `server.js`)
- `README.md` - project info and run steps

## Database Details
- Database name: `CampusLostFoundDB`
- Collection name: `items`
- Fields: `itemName`, `description`, `reportType`, `category`, `location`, `reportDate`, `studentName`, `rollNumber`, `contactEmail`, `status`, plus `createdAt` and `updatedAt` timestamps.

## API Endpoints
- `POST /api/items` - add a new report
- `GET /api/items` - get all reports (also supports `search`, `reportType`, `category`, `status`)
- `GET /api/items/:id` - get one report
- `PUT /api/items/:id` - update item details or status
- `DELETE /api/items/:id` - delete a report
- `GET /api/dashboard` - get item counts for dashboard

## How to Run Locally

### Backend
```bash
cd backend
npm install
```
Create a `.env` file inside `backend/` (check `.env.example`):
```env
PORT=5000
MONGO_URI=your_mongodb_connection_string
CLIENT_URL=http://localhost:5173
```
Run the server:
```bash
npm run dev
```

### Frontend
Open another terminal:
```bash
cd frontend
npm install
npm run dev
```
Then open `http://localhost:5173` in your browser.
