import { IsString, IsNumber, IsUrl, Min, IsInt, IsOptional } from 'class-validator';

export class CreateExerciseDto {
  @IsString()
  name: string;

  @IsString()
  description: string;

  @IsUrl()
  imageUrl: string;

  @IsNumber()
  @Min(1)
  duration: number;

  @IsNumber()
  @Min(0)
  calories: number;

  @IsInt()
  @IsOptional()  // Optionally, mark it as optional if needed
  day?: number; 
}