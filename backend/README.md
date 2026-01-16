# Movie Review Backend

A RESTful API backend for the Movie Review application built with NestJS, TypeORM, and MySQL.

## Features

- 🎬 Movie management (CRUD operations)
- ⭐ User reviews with ratings
- 🔍 Search and filter movies by category
- 🗄️ MySQL database with TypeORM
- ✅ Input validation with class-validator
- 🔒 CORS enabled for frontend integration

## Prerequisites

- Node.js (v16 or higher)
- MySQL Server (v8.0 or higher)
- npm or yarn

## Quick Start

### 1. Install Dependencies
```bash
npm install
```

### 2. Setup Database
Create a MySQL database:
```sql
CREATE DATABASE movie_review_db;
```

### 3. Configure Environment
Copy `.env.example` to `.env` and update with your database credentials:
```bash
cp .env.example .env
```

Edit `.env`:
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
# Development mode with hot reload
npm run start:dev

# Production mode
npm run build
npm run start:prod
```

The API will be available at `http://localhost:3000`

### 5. Seed Initial Data
Populate the database with sample movies:
```bash
curl http://localhost:3000/movies/seed
```

## API Documentation

For complete API documentation, see [BACKEND_DOCUMENTATION.md](./BACKEND_DOCUMENTATION.md)

### Quick API Reference

**Movies:**
- `GET /movies` - Get all movies (supports ?category=&search= filters)
- `GET /movies/:id` - Get single movie
- `POST /movies` - Create new movie
- `PATCH /movies/:id` - Update movie
- `DELETE /movies/:id` - Delete movie
- `GET /movies/seed` - Seed initial data

**Reviews:**
- `GET /reviews` - Get all reviews (supports ?movieId= filter)
- `GET /reviews/:id` - Get single review
- `POST /reviews` - Create new review
- `PATCH /reviews/:id` - Update review
- `DELETE /reviews/:id` - Delete review

## Project Structure

```
src/
├── movies/           # Movie module
│   ├── dto/         # Data Transfer Objects
│   ├── movie.entity.ts
│   ├── movies.controller.ts
│   ├── movies.service.ts
│   └── movies.module.ts
├── reviews/         # Reviews module
│   ├── dto/
│   ├── review.entity.ts
│   ├── reviews.controller.ts
│   ├── reviews.service.ts
│   └── reviews.module.ts
├── app.module.ts    # Root module
└── main.ts          # Application entry point
```

## Development Commands

```bash
# Start development server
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

## Technologies Used

- **NestJS** - Progressive Node.js framework
- **TypeORM** - ORM for TypeScript
- **MySQL2** - MySQL database driver
- **class-validator** - Validation decorators
- **class-transformer** - Object transformation
- **@nestjs/config** - Configuration management

## Database Schema

### Movies
- id, title, rating, image, category, duration, episodes, description

### Reviews
- id, movieId (FK), rating, comment

## License

This project is [UNLICENSED](LICENSE).
$ npm run test

# e2e tests
$ npm run test:e2e

# test coverage
$ npm run test:cov
```

## Deployment

When you're ready to deploy your NestJS application to production, there are some key steps you can take to ensure it runs as efficiently as possible. Check out the [deployment documentation](https://docs.nestjs.com/deployment) for more information.

If you are looking for a cloud-based platform to deploy your NestJS application, check out [Mau](https://mau.nestjs.com), our official platform for deploying NestJS applications on AWS. Mau makes deployment straightforward and fast, requiring just a few simple steps:

```bash
$ npm install -g @nestjs/mau
$ mau deploy
```

With Mau, you can deploy your application in just a few clicks, allowing you to focus on building features rather than managing infrastructure.

## Resources

Check out a few resources that may come in handy when working with NestJS:

- Visit the [NestJS Documentation](https://docs.nestjs.com) to learn more about the framework.
- For questions and support, please visit our [Discord channel](https://discord.gg/G7Qnnhy).
- To dive deeper and get more hands-on experience, check out our official video [courses](https://courses.nestjs.com/).
- Deploy your application to AWS with the help of [NestJS Mau](https://mau.nestjs.com) in just a few clicks.
- Visualize your application graph and interact with the NestJS application in real-time using [NestJS Devtools](https://devtools.nestjs.com).
- Need help with your project (part-time to full-time)? Check out our official [enterprise support](https://enterprise.nestjs.com).
- To stay in the loop and get updates, follow us on [X](https://x.com/nestframework) and [LinkedIn](https://linkedin.com/company/nestjs).
- Looking for a job, or have a job to offer? Check out our official [Jobs board](https://jobs.nestjs.com).

## Support

Nest is an MIT-licensed open source project. It can grow thanks to the sponsors and support by the amazing backers. If you'd like to join them, please [read more here](https://docs.nestjs.com/support).

## Stay in touch

- Author - [Kamil Myśliwiec](https://twitter.com/kammysliwiec)
- Website - [https://nestjs.com](https://nestjs.com/)
- Twitter - [@nestframework](https://twitter.com/nestframework)

## License

Nest is [MIT licensed](https://github.com/nestjs/nest/blob/master/LICENSE).
