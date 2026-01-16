# Movie Review Backend API Documentation

## Overview
This is the backend API for the Movie Review application built with NestJS, TypeORM, and MySQL.

## Technologies
- **Framework**: NestJS
- **Database**: MySQL
- **ORM**: TypeORM
- **Validation**: class-validator, class-transformer
- **Language**: TypeScript

## Prerequisites
- Node.js (v16 or higher)
- MySQL Server (v8.0 or higher)
- npm or yarn

## Setup Instructions

### 1. Install Dependencies
```bash
npm install
```

### 2. Database Configuration
Create a MySQL database named `movie_review_db`:
```sql
CREATE DATABASE movie_review_db;
```

### 3. Environment Configuration
Copy `.env.example` to `.env` and configure your database credentials:
```env
DB_HOST=localhost
DB_PORT=3306
DB_USERNAME=root
DB_PASSWORD=your_password
DB_DATABASE=movie_review_db
PORT=3000
```

### 4. Run the Application
```bash
# Development mode
npm run start:dev

# Production mode
npm run build
npm run start:prod
```

The server will start on `http://localhost:3000`

### 5. Seed Initial Data
To populate the database with initial movie data, make a GET request to:
```
GET http://localhost:3000/movies/seed
```

## Database Schema

### Movies Table
| Column | Type | Description |
|--------|------|-------------|
| id | INT (PK) | Auto-increment primary key |
| title | VARCHAR (unique) | Movie title |
| rating | DECIMAL(3,1) | Movie rating (0-5) |
| image | VARCHAR | Image filename |
| category | VARCHAR | Movie category |
| duration | VARCHAR | Movie duration |
| episodes | INT | Number of episodes |
| description | TEXT | Movie description |
| createdAt | TIMESTAMP | Creation timestamp |
| updatedAt | TIMESTAMP | Last update timestamp |

### Reviews Table
| Column | Type | Description |
|--------|------|-------------|
| id | INT (PK) | Auto-increment primary key |
| movieId | INT (FK) | Foreign key to movies table |
| rating | DECIMAL(3,1) | User rating (1-5) |
| comment | TEXT | User review comment |
| createdAt | TIMESTAMP | Creation timestamp |
| updatedAt | TIMESTAMP | Last update timestamp |

## API Endpoints

### Movies API

#### 0. Upload Movie Image (NEW!)
```http
POST /movies/upload
```

**Content-Type:** `multipart/form-data`

**Form Data:**
- `image` (file): Image file (jpg, jpeg, png, gif, webp)
- Max size: 5MB

**Response:**
```json
{
  "filename": "image-1736507840000-123456789.jpg",
  "path": "/uploads/image-1736507840000-123456789.jpg",
  "url": "http://localhost:3000/uploads/image-1736507840000-123456789.jpg"
}
```

**Important Notes:**
- Field name MUST be `image` (not `file`)
- Use the returned `filename` when creating a movie
- Images are served statically at `/uploads/{filename}`
- Accepted formats: jpg, jpeg, png, gif, webp
- Max file size: 5MB

**Postman Instructions:**
1. Select POST method
2. Enter URL: `http://localhost:3000/movies/upload`
3. Go to Body tab
4. Select `form-data`
5. Add key: `image` and change type to `File`
6. Click "Select Files" and choose your image
7. Send request

#### 1. Get All Movies
```http
GET /movies
```

**Query Parameters:**
- `category` (optional): Filter by category (All, Anime, Kdrama, Disney, Thriller)
- `search` (optional): Search by movie title

**Response:**
```json
[
  {
    "id": 1,
    "title": "Squid Game",
    "rating": 4.5,
    "image": "squid.jpg",
    "category": "Thriller",
    "duration": "8.2 hours",
    "episodes": 22,
    "description": "...",
    "createdAt": "2026-01-10T10:00:00.000Z",
    "updatedAt": "2026-01-10T10:00:00.000Z"
  }
]
```

#### 2. Get Single Movie
```http
GET /movies/:id
```

**Response:**
```json
{
  "id": 1,
  "title": "Squid Game",
  "rating": 4.5,
  "image": "squid.jpg",
  "category": "Thriller",
  "duration": "8.2 hours",
  "episodes": 22,
  "description": "...",
  "reviews": [...],
  "createdAt": "2026-01-10T10:00:00.000Z",
  "updatedAt": "2026-01-10T10:00:00.000Z"
}
```

#### 3. Create Movie
```http
POST /movies
```

**Request Body:**
```json
{
  "title": "New Movie",
  "image": "image-1736507840000-123456789.jpg",
  "category": "Anime",
  "duration": "2hr 30min",
  "episodes": 1,
  "description": "Movie description here"
}
```

**Validation Rules:**
- `title`: required, string, max 200 characters, unique
- `image`: required, string (filename from upload or URL)
- `category`: required, string
- `duration`: required, string
- `episodes`: required, integer, min 1
- `description`: required, string

**Note:** Rating is automatically calculated from user reviews, so don't include it when creating a movie.

#### 4. Update Movie
```http
PATCH /movies/:id
```

**Request Body:**
```json
{
  "title": "Updated Title",
  "rating": 5.0
}
```
All fields are optional.

#### 5. Delete Movie
```http
DELETE /movies/:id
```

**Response:** 200 OK (no content)

#### 6. Seed Initial Data
```http
GET /movies/seed
```

Populates the database with initial movie data.

### Reviews API

#### 1. Get All Reviews
```http
GET /reviews
```

**Query Parameters:** None (returns all reviews)

**Response:**
```json
[
  {
    "id": 1,
    "movieId": 1,
    "rating": 5,
    "comment": "Amazing movie!",
    "movie": {...},
    "createdAt": "2026-01-10T10:00:00.000Z",
    "updatedAt": "2026-01-10T10:00:00.000Z"
  }
]
```

#### 1b. Get Reviews by Movie ID
```http
GET /reviews?movieId=1
```
OR
```http
GET /reviews/movie/1
```

**Response:** Same as above, filtered by movie ID

#### 2. Get Single Review
```http
GET /reviews/:id
```

**Response:**
```json
{
  "id": 1,
  "movieId": 1,
  "rating": 5,
  "comment": "Amazing movie!",
  "movie": {...},
  "createdAt": "2026-01-10T10:00:00.000Z",
  "updatedAt": "2026-01-10T10:00:00.000Z"
}
```

#### 3. Create Review
```http
POST /reviews
```

**Request Body:**
```json
{
  "movieId": 1,
  "rating": 5,
  "comment": "Great movie, highly recommended!"
}
```

**Validation Rules:**
- `movieId`: required, integer
- `rating`: required, number, 1-5
- `comment`: required, string

#### 4. Update Review
```http
PATCH /reviews/:id
```

**Request Body:**
```json
{
  "rating": 4,
  "comment": "Good movie!"
}
```
All fields are optional.

#### 5. Delete Review
```http
DELETE /reviews/:id
```

**Response:** 200 OK (no content)

## Error Responses

### 400 Bad Request
```json
{
  "statusCode": 400,
  "message": ["rating must be a number between 1 and 5"],
  "error": "Bad Request"
}
```

### 404 Not Found
```json
{
  "statusCode": 404,
  "message": "Movie with ID 1 not found",
  "error": "Not Found"
}
```

### 409 Conflict
```json
{
  "statusCode": 409,
  "message": "Movie with this title already exists",
  "error": "Conflict"
}
```

## CORS Configuration
CORS is enabled for the following origins:
- `http://localhost:5173` (Vite default)
- `http://localhost:3000`

## Available Categories
- All
- Anime
- Kdrama
- Disney
- Thriller

## Testing the API

### Using cURL

Get all movies:
```bash
curl http://localhost:3000/movies
```

Get movies by category:
```bash
curl "http://localhost:3000/movies?category=Anime"
```

Search movies:
```bash
curl "http://localhost:3000/movies?search=demon"
```

Create a review:
```bash
curl -X POST http://localhost:3000/reviews \
  -H "Content-Type: application/json" \
  -d '{"movieId": 1, "rating": 5, "comment": "Excellent movie!"}'
```

### Using Postman or Thunder Client
Import the endpoints above and test them directly in your API client.

## Development Commands

```bash
# Start development server with hot reload
npm run start:dev

# Build for production
npm run build

# Run production build
npm run start:prod

# Run tests
npm run test

# Run e2e tests
npm run test:e2e

# Lint code
npm run lint

# Format code
npm run format
```

## Notes

- **Rating System**: Movie ratings are automatically calculated as the average of all user reviews. Do not include `rating` when creating a movie.
- TypeORM `synchronize: true` is enabled for development. **Disable it in production** to prevent automatic schema changes.
- The database schema is automatically created on first run.
- Use the `/movies/seed` endpoint to populate initial movie data.
- All timestamps are in UTC format.
- Foreign key constraints ensure referential integrity between movies and reviews.
- **Image Upload**: Always upload images first using `/movies/upload`, then use the returned filename when creating movies.
- **Field Name**: When uploading images, the field name must be `image` (not `file`).

## Project Structure

```
src/
├── movies/
│   ├── dto/
│   │   ├── create-movie.dto.ts
│   │   └── update-movie.dto.ts
│   ├── movie.entity.ts
│   ├── movies.controller.ts
│   ├── movies.service.ts
│   └── movies.module.ts
├── reviews/
│   ├── dto/
│   │   ├── create-review.dto.ts
│   │   └── update-review.dto.ts
│   ├── review.entity.ts
│   ├── reviews.controller.ts
│   ├── reviews.service.ts
│   └── reviews.module.ts
├── app.module.ts
├── app.controller.ts
├── app.service.ts
└── main.ts
```

## Support

For issues or questions, please refer to the NestJS documentation: https://docs.nestjs.com
