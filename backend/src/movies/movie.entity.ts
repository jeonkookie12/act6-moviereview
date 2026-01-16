import { Entity, Column, PrimaryGeneratedColumn, OneToMany } from 'typeorm';
import { Review } from '../reviews/review.entity';

@Entity('movies')
export class Movie {
  @PrimaryGeneratedColumn()
  id: number;

  @Column({ unique: true })
  title: string;

  @Column('decimal', { precision: 3, scale: 1, default: 0 })
  rating: number;

  @Column()
  image: string;

  @Column()
  category: string;

  @Column()
  duration: string;

  @Column()
  episodes: number;

  @Column('text')
  description: string;

  @OneToMany(() => Review, (review) => review.movie, { cascade: true })
  reviews: Review[];

  @Column({ type: 'timestamp', default: () => 'CURRENT_TIMESTAMP' })
  createdAt: Date;

  @Column({ type: 'timestamp', default: () => 'CURRENT_TIMESTAMP', onUpdate: 'CURRENT_TIMESTAMP' })
  updatedAt: Date;
}
