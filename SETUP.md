# Digital Lost & Found - Quick Start Guide

## Overview
This is a complete full-stack web application for managing lost and found items on a college campus.

## What's Included

### ✅ Backend (Node.js + Express)
- RESTful API with 3 main modules:
  - **Items**: Report, search, and manage lost items
  - **Users**: User registration, login, and profile management
  - **Claims**: Claim items, track claims, approve/reject requests
- SQLite database for persistent storage
- File upload handling with multer
- JWT-based authentication
- Password hashing with bcryptjs

### ✅ Frontend (React)
- Modern, responsive UI with React 18
- Pages included:
  - Dashboard: View recently reported items
  - Report Item: Form to report lost items with photo upload
  - Search Items: Advanced search and filtering
  - Item Details: View item, submit claims, manage claims
  - User Profile: View profile, edit details, see history
  - Login/Register: User authentication
- Fully styled with CSS (no external UI library)
- Error handling and loading states
- Local storage for session management

### ✅ Database
- SQLite database with 3 tables:
  - Users (id, name, email, password, phone, college_id)
  - Items (id, user_id, title, description, category, location, status, photo_url)
  - Claims (id, item_id, claimer_id, description, status)

## Installation Steps

### Step 1: Install Node.js
Download from https://nodejs.org (LTS version recommended)

### Step 2: Backend Installation
```powershell
# Open PowerShell and navigate to backend
cd "c:\Users\HP\OneDrive\Desktop\detect\backend"

# Install dependencies
npm install

# Start the server
npm start
```
Expected output:
```
Server running on http://localhost:5000
Digital Lost & Found Backend initialized
Connected to SQLite database
Database tables initialized
```

### Step 3: Frontend Installation
Open a NEW PowerShell window and run:
```powershell
# Navigate to frontend
cd "c:\Users\HP\OneDrive\Desktop\detect\frontend"

# Install dependencies
npm install

# Start the development server
npm start
```
This will automatically open your browser at `http://localhost:3000`

## Using the Application

### 1. Create an Account
- Click "Register" in the navigation
- Fill in your details:
  - Full Name
  - Email
  - Password
  - Phone (optional)
  - College ID (optional)
- Click "Register"

### 2. Report a Lost Item
- Click "Report Lost Item"
- Fill in item details:
  - **Title**: Name of the item (required)
  - **Description**: Detailed description
  - **Category**: Select type (Electronics, Accessories, etc.)
  - **Location Lost**: Where it was lost
  - **Date Lost**: When it was lost
  - **Photo**: Upload image of item (max 5MB)
- Click "Report Item"

### 3. Search for Items
- Click "Search Items"
- Use filters:
  - Search by keyword
  - Filter by category
  - View Lost or Found items
- Click "View Details" on any item

### 4. Claim an Item
- Open an item's detail page
- Scroll to "Claim this Item" section
- Describe why you claim it (unique features, how you found it, etc.)
- Click "Submit Claim"
- Original reporter will review and approve/reject

### 5. Manage Your Items
- Go to your Profile
- See all items you've reported
- View claims on your items
- Approve claims if verified
- Mark items as found when claimed

## Directory Structure

```
detect/
├── backend/
│   ├── models/database.js
│   ├── routes/
│   │   ├── items.js
│   │   ├── users.js
│   │   └── claims.js
│   ├── uploads/                 (photos stored here)
│   ├── server.js
│   ├── package.json
│   └── lost_found.db           (database created automatically)
├── frontend/
│   ├── src/
│   │   ├── pages/
│   │   │   ├── Dashboard.js
│   │   │   ├── ReportItem.js
│   │   │   ├── SearchItems.js
│   │   │   ├── ItemDetail.js
│   │   │   ├── UserProfile.js
│   │   │   ├── Login.js
│   │   │   └── Register.js
│   │   ├── App.js
│   │   ├── App.css
│   │   └── index.js
│   ├── public/index.html
│   ├── package.json
│   └── node_modules/
└── README.md
```

## Key Features

### 🔐 Security
- Password hashing with bcryptjs
- JWT authentication tokens
- CORS enabled for secure API calls
- Email uniqueness validation

### 📸 Photo Handling
- Upload photos with lost items
- Supported formats: JPG, PNG, GIF
- Max file size: 5MB
- Photos stored on server, served via HTTP

### 🔍 Search & Filter
- Search by item name/description
- Filter by category
- Filter by status (lost/found)
- Instant results

### 📋 Claim System
- Submit detailed claims
- Original reporter approves/rejects
- Item status updates automatically
- View claim history

### 👤 User Profiles
- View user information
- Edit profile details
- See all reported items
- Track submitted claims

## Testing the App

### Test User Account
You can create your own account or use this test data:
```
Email: test@college.edu
Password: password123
```

### Test Workflow
1. Register with email: `test1@college.edu`
2. Report an item:
   - Title: "Blue Backpack"
   - Category: Bags
   - Location: Library
   - Add a photo if you have one
3. Register another account: `test2@college.edu`
4. Search for the blue backpack
5. Click "View Details" and submit a claim
6. Switch back to first account
7. Go to profile to see and approve the claim

## Troubleshooting

### Port Already in Use
If you get "EADDRINUSE" error:
```powershell
# Find and stop the process using the port
netstat -ano | findstr :5000
taskkill /PID <PID> /F
```

### npm install fails
```powershell
# Clear npm cache and try again
npm cache clean --force
npm install
```

### Frontend can't connect to backend
- Make sure backend is running on http://localhost:5000
- Check browser console for CORS errors
- Restart both frontend and backend

### Database issues
```powershell
# Delete the database file and restart backend
rm .\lost_found.db
npm start  # This will recreate the database
```

### Photo upload not working
- Check file size (max 5MB)
- Only JPG, PNG, GIF allowed
- Check `backend/uploads/` folder exists

## API Reference

### Items API
```
POST /api/items - Report new item (multipart form-data)
GET /api/items - Get all items
GET /api/items/:id - Get item details
PUT /api/items/:id - Update item
DELETE /api/items/:id - Delete item
```

### Users API
```
POST /api/users/register - Create new user
POST /api/users/login - Login user
GET /api/users/:id - Get user profile
PUT /api/users/:id - Update profile
```

### Claims API
```
POST /api/claims - Submit claim
GET /api/claims/item/:id - Get claims for item
GET /api/claims/user/:id - Get user's claims
PUT /api/claims/:id - Update claim status
DELETE /api/claims/:id - Delete claim
```

## Customization

### Change Colors
Edit `frontend/src/App.css`:
- Main color: `#667eea` (purple)
- Secondary: `#764ba2` (dark purple)

### Change Server Port
Edit `backend/server.js`:
```javascript
const PORT = process.env.PORT || 5000;  // Change 5000 to desired port
```

### Add More Categories
Edit `frontend/src/pages/ReportItem.js` select options

## Next Steps

1. **Deploy**: Deploy backend to Heroku, Railway, or similar
2. **Database**: Use PostgreSQL instead of SQLite for production
3. **Email**: Add email notifications when claims are made
4. **Admin Panel**: Create admin dashboard for moderation
5. **Maps**: Integrate Google Maps for location tracking
6. **Mobile**: Convert to React Native for mobile app

## Support

For issues or questions:
1. Check the troubleshooting section above
2. Check browser console (F12) for error messages
3. Check backend console output

Enjoy your Digital Lost & Found Portal! 🎉
