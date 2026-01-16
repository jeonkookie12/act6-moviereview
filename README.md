# Act6 - Movie Review Platform

A full-stack Movie Review application with movie management, reviews, and image upload functionality, built with NestJS backend and React frontend.

## 🚀 Tech Stack

### Backend
- **NestJS** - Progressive Node.js framework
- **TypeScript** - Type-safe JavaScript
- **TypeORM** - Database ORM
- **Multer** - File upload handling
- **RESTful API** - Standard HTTP methods

### Frontend
- **React** - UI library
- **Vite** - Fast build tool
- **CSS** - Custom styling
- **Image Display** - Movie posters and thumbnails

## 📁 Project Structure

```
Act6-MovieReview/
├── backend/                    # NestJS REST API
│   ├── src/
│   │   ├── movies/             # Movies module (CRUD operations)
│   │   │   ├── movie.entity.ts
│   │   │   ├── movies.service.ts
│   │   │   └── dto/
│   │   ├── reviews/            # Reviews module (CRUD operations)
│   │   │   ├── review.entity.ts
│   │   │   ├── reviews.service.ts
│   │   │   └── dto/
│   │   └── main.ts             # Entry point
│   ├── uploads/                # Uploaded movie images
│   └── package.json
└── frontend/                   # React application
    ├── src/
    │   ├── App.jsx             # Main component
    │   ├── img/                # Static images
    │   └── main.jsx            # Entry point
    └── package.json
```

## 🎯 Features

### Movies Management
- ✅ Create new movies
- ✅ View all movies
- ✅ View single movie details
- ✅ Update movie information
- ✅ Delete movies
- ✅ Upload movie posters/images
- ✅ Display movie thumbnails

### Reviews System
- ✅ Add reviews to movies
- ✅ Rate movies (1-5 stars or 1-10 scale)
- ✅ View all reviews for a movie
- ✅ Update reviews
- ✅ Delete reviews
- ✅ Average rating calculation
- ✅ Review text and rating

## 🛠️ Setup Instructions

### Prerequisites
- Node.js (v16 or higher)
- npm or yarn
- Database (MySQL/PostgreSQL/SQLite)

### Backend Setup

1. Navigate to backend directory:
   ```bash
   cd backend
   ```

2. Install dependencies:
   ```bash
   npm install
   ```

3. Configure environment variables:
   - Create a `.env` file in the backend directory
   - Add the following variables:
     ```
     PORT=3000
     DB_TYPE=mysql
     DB_HOST=localhost
     DB_PORT=3306
     DB_USERNAME=your_db_username
     DB_PASSWORD=your_db_password
     DB_DATABASE=movie_review_db
     UPLOAD_PATH=./uploads
     MAX_FILE_SIZE=5242880
     ```

4. Create uploads directory:
   ```bash
   mkdir uploads
   ```

5. Start the development server:
   ```bash
   npm run start:dev
   ```

The backend will run on `http://localhost:3000` (default)

### Frontend Setup

1. Navigate to frontend directory:
   ```bash
   cd frontend
   ```

2. Install dependencies:
   ```bash
   npm install
   ```

3. Configure environment variables (if needed):
   - Create a `.env` file in the frontend directory
   - Add your API base URL:
     ```
     VITE_API_URL=http://localhost:3000
     ```

4. Start the development server:
   ```bash
   npm run dev
   ```

The frontend will run on `http://localhost:5173` (default for Vite)

## 📝 API Endpoints

### Movies
- `GET /movies` - Get all movies
- `GET /movies/:id` - Get movie by ID with reviews
- `POST /movies` - Create new movie
- `POST /movies/upload` - Upload movie poster image
- `PATCH /movies/:id` - Update movie
- `DELETE /movies/:id` - Delete movie
- `GET /movies/:id/reviews` - Get all reviews for a movie

### Reviews
- `GET /reviews` - Get all reviews
- `GET /reviews/:id` - Get review by ID
- `POST /reviews` - Create new review
- `PATCH /reviews/:id` - Update review
- `DELETE /reviews/:id` - Delete review

## 📊 Database Entities

### Movie Entity
```typescript
{
  id: number
  title: string
  description: string
  director: string
  genre: string
  releaseYear: number
  posterUrl: string
  duration: number (in minutes)
  reviews: Review[]
  averageRating: number (calculated)
  createdAt: Date
  updatedAt: Date
}
```

### Review Entity
```typescript
{
  id: number
  movieId: number
  movie: Movie
  reviewerName: string
  rating: number (1-5 or 1-10)
  comment: string
  createdAt: Date
  updatedAt: Date
}
```

## 🖼️ File Upload

### Supported Formats
- **Images**: JPG, JPEG, PNG, GIF
- **Max Size**: 5MB (configurable)

### Upload Process
1. Select movie poster file
2. POST to `/movies/upload` with multipart/form-data
3. Receive file URL in response
4. Use URL when creating/updating movie

### File Storage
- Files are stored in `backend/uploads/` directory
- Accessible via `/uploads/:filename` endpoint
- Original filenames are preserved with timestamp prefix

## 🎬 Movie Rating System

- **Rating Scale**: 1-5 stars (or 1-10, configurable)
- **Average Rating**: Automatically calculated from all reviews
- **Review Count**: Displayed with each movie
- **Latest Reviews**: Sorted by creation date

## 🧪 Testing

### Backend Tests
```bash
cd backend
npm run test
```

### End-to-End Tests
```bash
cd backend
npm run test:e2e
```

## 📚 Documentation

- Backend API documentation: [backend/BACKEND_DOCUMENTATION.md](backend/BACKEND_DOCUMENTATION.md)
- Backend README: [backend/README.md](backend/README.md)
- Frontend README: [frontend/README.md](frontend/README.md)

## 👨‍💻 Development

### Backend Architecture
The backend uses NestJS with the following structure:
- **Movies Module** - Handles movie CRUD and file uploads
- **Reviews Module** - Manages movie reviews and ratings
- **Entities** - TypeORM models with relationships
- **DTOs** - Request validation for all endpoints
- **File Upload** - Multer integration for image handling
- **Static Files** - Serves uploaded images

### Frontend Development
The frontend is built with React and features:
- **Movie Gallery** - Grid view of all movies with posters
- **Movie Details** - Detailed view with reviews
- **Review Form** - Submit reviews with ratings
- **Image Upload** - Movie poster upload interface
- **Responsive Design** - Mobile-friendly layout
- **Rating Display** - Star rating visualization

## 🎨 UI Features

- Movie cards with poster thumbnails
- Star rating display and input
- Movie detail modal/page
- Review submission form
- Average rating calculation
- Genre filtering
- Search by title/director
- Responsive grid layout

## 🔒 Security Features

- File type validation (images only)
- File size limits
- Sanitized filenames
- SQL injection prevention with ORM
- Input validation with DTOs

## 🚢 Deployment

### Backend Deployment
- Configure file upload path for production
- Set up cloud storage (AWS S3, Cloudinary) for scalability
- Configure CORS for frontend domain
- Set environment variables

### Frontend Deployment
- Build the production bundle: `npm run build`
- Deploy the `dist` folder to hosting service
- Configure production API URL
- Ensure image URLs are accessible

## 💡 Future Enhancements

- User authentication for reviews
- Movie search with filters
- Favorite/watchlist functionality
- Social sharing features
- Advanced rating analytics
- Movie recommendations

## 📄 License

This project is part of Laboratory Activities coursework.
