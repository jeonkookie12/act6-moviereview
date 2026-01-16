import { IsString, IsNumber, IsNotEmpty, Min, Max, IsInt } from 'class-validator';

export class CreateReviewDto {
  @IsInt()
  @IsNotEmpty()
  movieId: number;

  @IsNumber()
  @Min(1)
  @Max(5)
  rating: number;

  @IsString()
  @IsNotEmpty()
  comment: string;
}
