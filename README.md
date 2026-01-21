# Digital Lost & Found Web Portal

A photo-based web portal for college campuses to report and claim lost items.

## Features

- **User Authentication**: Register and login with secure password hashing
- **Report Lost Items**: Users can report lost items with photos, descriptions, and location details
- **Search Functionality**: Search and filter lost/found items by title, category, and status
- **Item Claims**: Users can claim items they believe are theirs with detailed descriptions
- **Claim Management**: Item reporters can approve or reject claims
- **User Profiles**: View user profiles and manage reported items
- **Photo Upload**: Support for image uploads (JPG, PNG, GIF, max 5MB)
- **Real-time Updates**: See claims and updates in real-time

## Project Structure

```
detect/
├── backend/
│   ├── models/
│   │   └── database.js          # SQLite database setup
│   ├── routes/
│   │   ├── items.js             # Item CRUD endpoints
│   │   ├── users.js             # User auth & profile endpoints
│   │   └── claims.js            # Claim management endpoints
│   ├── uploads/                 # Photo storage directory
│   ├── server.js                # Express server setup
│   └── package.json
└── frontend/
    ├── src/
    │   ├── pages/
    │   │   ├── Dashboard.js      # Home page with recent items
    │   │   ├── ReportItem.js     # Form to report lost items
    │   │   ├── SearchItems.js    # Search and filter items
    │   │   ├── ItemDetail.js     # Item details & claims
    │   │   ├── UserProfile.js    # User profile page
    │   │   ├── Login.js          # Login page
    │   │   └── Register.js       # Registration page
    │   ├── App.js                # Main app component
    │   ├── App.css               # Global styles
    │   └── index.js              # React entry point
    ├── public/
    │   └── index.html
    └── package.json
```

## Installation & Setup

### Backend Setup

1. Navigate to the backend directory:
```bash
cd backend
```

2. Install dependencies:
```bash
npm install
```

3. Start the server:
```bash
npm start
```

The backend will run on `http://localhost:5000`

### Frontend Setup

1. Navigate to the frontend directory:
```bash
cd frontend
```

2. Install dependencies:
```bash
npm install
```

3. Start the development server:
```bash
npm start
```

The frontend will run on `http://localhost:3000`

## API Endpoints

### Items
- `GET /api/items` - Get all items (with filters: status, category, search)
- `GET /api/items/:id` - Get item by ID
- `POST /api/items` - Report a new item (multipart/form-data with photo)
- `PUT /api/items/:id` - Update item details
- `DELETE /api/items/:id` - Delete item

### Users
- `POST /api/users/register` - Register new user
- `POST /api/users/login` - Login user
- `GET /api/users/:id` - Get user profile
- `PUT /api/users/:id` - Update user profile

### Claims
- `POST /api/claims` - Submit a claim for an item
- `GET /api/claims/item/:item_id` - Get all claims for an item
- `GET /api/claims/user/:user_id` - Get all claims made by a user
- `PUT /api/claims/:id` - Update claim status (pending, approved, rejected)
- `DELETE /api/claims/:id` - Delete a claim

## Usage

### Reporting a Lost Item

1. Register or login to your account
2. Click "Report Lost Item" from navigation
3. Fill in item details:
   - Title (required)
   - Description
   - Category (Electronics, Accessories, etc.)
   - Location where lost
   - Date lost
   - Upload a photo (optional)
4. Submit the form

### Searching for Items

1. Go to "Search Items" page
2. Use filters:
   - Search by title/keywords
   - Filter by category
   - View lost or found items
3. Click on an item to see full details

### Claiming an Item

1. View an item's details page
2. If you believe it's yours, submit a claim with:
   - Description of how you identify the item
   - Any unique features you remember
3. Item reporter will review your claim
4. Wait for approval (can message reporter directly if contact info is shown)

### Managing Claims (Item Reporter)

1. Go to your profile
2. View your reported items
3. See claims submitted by others
4. Approve or reject claims based on claimant's description

## Technologies Used

### Backend
- **Node.js & Express**: REST API server
- **SQLite3**: Lightweight database
- **Multer**: File upload handling
- **bcryptjs**: Password hashing
- **jsonwebtoken**: Authentication tokens
- **CORS**: Cross-origin request handling

### Frontend
- **React**: UI framework
- **React Router**: Client-side navigation
- **Axios**: HTTP client for API calls
- **CSS3**: Styling and responsive design

## Database Schema

### Users Table
```sql
CREATE TABLE users (
  id INTEGER PRIMARY KEY,
  name TEXT NOT NULL,
  email TEXT UNIQUE NOT NULL,
  password TEXT NOT NULL,
  phone TEXT,
  college_id TEXT,
  created_at DATETIME
)
```

### Items Table
```sql
CREATE TABLE items (
  id INTEGER PRIMARY KEY,
  user_id INTEGER,
  title TEXT NOT NULL,
  description TEXT,
  category TEXT,
  location TEXT,
  status TEXT (lost/found),
  photo_url TEXT,
  date_lost DATETIME,
  created_at DATETIME
)
```

### Claims Table
```sql
CREATE TABLE claims (
  id INTEGER PRIMARY KEY,
  item_id INTEGER,
  claimer_id INTEGER,
  description TEXT,
  status TEXT (pending/approved/rejected),
  created_at DATETIME,
  resolved_at DATETIME
)
```

## Features in Detail

### Photo Upload
- Supported formats: JPEG, JPG, PNG, GIF
- Maximum file size: 5MB
- Photos are stored in `backend/uploads/`
- Photos are served via `/uploads/` endpoint

### Search & Filter
- Search by item title and description
- Filter by category (Electronics, Accessories, Clothing, Bags, Documents, Other)
- Filter by status (Lost, Found)
- Results sorted by newest first

### Authentication
- Password hashing with bcryptjs (salt rounds: 10)
- JWT tokens valid for 7 days
- Token stored in localStorage on client
- Protected routes require authentication

### Claim Workflow
1. User reports lost item
2. Other users submit claims with descriptions
3. Item reporter views and verifies claims
4. Approves matching claim (item status changes to "found")
5. Rejects incorrect claims
6. Claimed item is marked as resolved

## Security Considerations

- Passwords are hashed before storage
- JWT tokens for session management
- Email uniqueness constraint for user accounts
- File type validation for uploads
- File size limits on uploads
- CORS enabled for client-server communication

## Future Enhancements

- Email notifications when claims are submitted/updated
- Direct messaging between users
- Item location map integration
- QR codes for quick item sharing
- Admin dashboard for moderation
- Advanced search with proximity filtering
- Item categories with tags
- User reputation system
- Batch item import/export

## Troubleshooting

### Backend won't start
- Check if port 5000 is already in use
- Ensure Node.js and npm are installed
- Delete `node_modules` and reinstall: `npm install`

### Database not found
- Database is created automatically on first run
- Check `backend/` directory for `lost_found.db` file

### Frontend can't connect to backend
- Ensure backend is running on port 5000
- Check "proxy" setting in `frontend/package.json`
- Clear browser cache and restart frontend

### Photo uploads failing
- Check file size (max 5MB)
- Ensure correct image format (JPG, PNG, GIF)
- Check `backend/uploads/` directory permissions

## License

MIT License - Feel free to use and modify for your college campus needs.

## Support

For issues or questions, please create an issue in the project repository.
