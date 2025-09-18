import { Module } from '@nestjs/common';
import { MongooseModule } from '@nestjs/mongoose';
import { ExerciseService } from './exercise.service';
import { ExerciseController } from './exercise.controller';
import { WorkoutPlan, WorkoutPlanSchema } from './schemas/workout-plan.schema';
import { SeedService } from './seed.service';
import { GeminiService } from 'src/gemini/gemini.service';

@Module({
  imports: [
    MongooseModule.forFeature([{ name: WorkoutPlan.name, schema: WorkoutPlanSchema }]),
  ],
  controllers: [ExerciseController],
  providers: [ExerciseService, SeedService, GeminiService],
})
export class ExerciseModule {}