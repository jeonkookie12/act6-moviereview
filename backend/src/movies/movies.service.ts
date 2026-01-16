import { Injectable, NotFoundException, ConflictException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Movie } from './movie.entity';
import { CreateMovieDto } from './dto/create-movie.dto';
import { UpdateMovieDto } from './dto/update-movie.dto';

@Injectable()
export class MoviesService {
  constructor(
    @InjectRepository(Movie)
    private moviesRepository: Repository<Movie>,
  ) {}

  async create(createMovieDto: CreateMovieDto): Promise<Movie> {
    const existingMovie = await this.moviesRepository.findOne({
      where: { title: createMovieDto.title },
    });

    if (existingMovie) {
      throw new ConflictException('Movie with this title already exists');
    }

    const movie = this.moviesRepository.create(createMovieDto);
    return await this.moviesRepository.save(movie);
  }

  async findAll(category?: string, search?: string): Promise<Movie[]> {
    const queryBuilder = this.moviesRepository.createQueryBuilder('movie')
      .leftJoinAndSelect('movie.reviews', 'review');

    if (category && category !== 'All') {
      queryBuilder.andWhere('movie.category = :category', { category });
    }

    if (search) {
      queryBuilder.andWhere('movie.title LIKE :search', { search: `%${search}%` });
    }

    const movies = await queryBuilder.getMany();

    // Calculate average rating for each movie
    movies.forEach(movie => {
      if (movie.reviews && movie.reviews.length > 0) {
        const totalRating = movie.reviews.reduce((sum, review) => sum + Number(review.rating), 0);
        movie.rating = Number((totalRating / movie.reviews.length).toFixed(1));
      }
    });

    return movies;
  }

  async findOne(id: number): Promise<Movie> {
    const movie = await this.moviesRepository.findOne({
      where: { id },
      relations: ['reviews'],
    });

    if (!movie) {
      throw new NotFoundException(`Movie with ID ${id} not found`);
    }

    // Calculate average rating from reviews
    if (movie.reviews && movie.reviews.length > 0) {
      const totalRating = movie.reviews.reduce((sum, review) => sum + Number(review.rating), 0);
      movie.rating = Number((totalRating / movie.reviews.length).toFixed(1));
    }

    return movie;
  }

  async update(id: number, updateMovieDto: UpdateMovieDto): Promise<Movie> {
    const movie = await this.findOne(id);

    if (updateMovieDto.title !== undefined && updateMovieDto.title !== movie.title) {
      const existingMovie = await this.moviesRepository.findOne({
        where: { title: updateMovieDto.title },
      });

      if (existingMovie) {
        throw new ConflictException('Movie with this title already exists');
      }
    }

    Object.assign(movie, updateMovieDto);
    return await this.moviesRepository.save(movie);
  }

  async remove(id: number): Promise<void> {
    const movie = await this.findOne(id);
    await this.moviesRepository.remove(movie);
  }

  async seed(): Promise<Movie[]> {
    const movies = [
      {
        title: 'Squid Game',
        rating: 4.5,
        image: 'squid.jpg',
        category: 'Thriller',
        duration: '8.2 hours',
        episodes: 22,
        description: 'Squid Game is a South Korean dystopian survival thriller drama series created by Hwang Dong-hyuk for Netflix. The show follows 456 players, all facing severe financial hardship, who participate in deadly versions of children\'s games for a chance to win a massive ₩45.6 billion prize.',
      },
      {
        title: 'Girl From Nowhere',
        rating: 4.2,
        image: 'nano.jpg',
        category: 'Thriller',
        duration: '50mins',
        episodes: 21,
        description: 'Nanno is an immortal girl, that transfers into different schools in Thailand, exposing students and teachers lies, giving karma and punishing evil doers.',
      },
      {
        title: 'S Line',
        rating: 4.0,
        image: 'sline.jpg',
        category: 'Kdrama',
        duration: '52mins',
        episodes: 6,
        description: 'Suddenly red lines appear above people\'s head. These red lines connect people who have had sex relations. Due to this, embarrassing or secret sides of people are revealed. People call these red lines "S Line."',
      },
      {
        title: 'Dora',
        rating: 3.0,
        image: 'dora.jpg',
        category: 'Disney',
        duration: '1hr 42mins',
        episodes: 1,
        description: 'Teenage explorer Dora leads her friends on an adventure to save her parents and solve the mystery behind a lost city of gold.',
      },
      {
        title: 'Tangled',
        rating: 3.5,
        image: 'tangled.jpg',
        category: 'Disney',
        duration: '1hr 40mins',
        episodes: 1,
        description: 'Beautiful princess Rapunzel has been locked away in a tower since she was captured as a baby by an old hag. Her magical long blonde hair has the power to provide eternal youth, and the evil Gothel uses this power to keep her young.',
      },
      {
        title: 'The Little Mermaid',
        rating: 2.0,
        image: 'ariel.jpg',
        category: 'Disney',
        duration: '2hrs 15mins',
        episodes: 1,
        description: 'A young mermaid makes a deal with a sea witch to trade her beautiful voice for human legs so she can discover the world above water and impress a prince.',
      },
      {
        title: 'The Judge From Hell',
        rating: 5.0,
        image: 'bitna.png',
        category: 'Kdrama',
        duration: '1hr 10mins',
        episodes: 14,
        description: 'Kang Bit Na, an elite judge with a beautiful appearance, is a demon whose mission is to punish those who have wronged others and send them to Hell. However, the righteous Detective Han Da On is determined to change her ways.',
      },
      {
        title: 'All Of Us Are Dead',
        rating: 4.0,
        image: 'aos.jpg',
        category: 'Thriller',
        duration: '1hr 6mins',
        episodes: 13,
        description: 'A high school becomes ground zero for a zombie virus outbreak. Trapped students must fight their way out or turn into one of the rabid infected.',
      },
      {
        title: 'JuJutsu Kaisen',
        rating: 5.0,
        image: 'gojo.jpg',
        category: 'Anime',
        duration: '1hr 45mins',
        episodes: 24,
        description: 'A boy swallows a cursed talisman, the finger of a demon, and becomes cursed himself. He enters a shamans school to be able to locate the demons other body parts and thus exorcise himself.',
      },
      {
        title: 'Demon Slayer The Movie',
        rating: 4.0,
        image: 'demon.png',
        category: 'Anime',
        duration: '2hr 35mins',
        episodes: 1,
        description: 'The Demon Slayer Corps are drawn into the Infinity Castle, where Tanjiro and the Hashira face terrifying Upper Rank demons in a desperate fight as the final battle against Muzan Kibutsuji begins.',
      },
    ];

    const createdMovies: Movie[] = [];
    for (const movieData of movies) {
      const existing = await this.moviesRepository.findOne({
        where: { title: movieData.title },
      });

      if (!existing) {
        const movie = this.moviesRepository.create(movieData);
        createdMovies.push(await this.moviesRepository.save(movie));
      }
    }

    return createdMovies;
  }
}
