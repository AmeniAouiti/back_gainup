import { Module } from '@nestjs/common';
import { MongooseModule } from '@nestjs/mongoose';
import { SeedService } from './seed.service';
import { WorkoutPlan, WorkoutPlanSchema } from './schemas/workout-plan.schema';
import { GeminiService } from 'src/gemini/gemini.service';
import { ExerciseService } from './exercise.service';

@Module({
  imports: [MongooseModule.forFeature([{ name: WorkoutPlan.name, schema: WorkoutPlanSchema }])],
  providers: [SeedService,GeminiService,ExerciseService],
  exports: [SeedService],
})
export class SeedModule {}