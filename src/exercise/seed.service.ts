import { Injectable } from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { Model } from 'mongoose';
import { WorkoutPlan, WorkoutPlanDocument } from './schemas/workout-plan.schema';
import { GeminiService } from 'src/gemini/gemini.service';

@Injectable()
export class SeedService {
  constructor(
    @InjectModel(WorkoutPlan.name) private workoutPlanModel: Model<WorkoutPlanDocument>,
    private geminiService: GeminiService,
  ) {}

  async seed(userGoal: string, totalDays: number) {
    try {
      const allExercises = [];
      for (let day = 1; day <= totalDays; day++) {
        const exercisesForDay = [
          {
            // Add exercise details here
          },
        ];
        allExercises.push({ day, exercises: exercisesForDay });
      }

      const workoutPlan = new this.workoutPlanModel({
        goal: userGoal,
        totalDays,
        data: allExercises,
      });

      await workoutPlan.save();
      return workoutPlan;
    } catch (error) {
      console.error('Error seeding workout plan:', error.message);
      throw new Error('Failed to seed workout plan');
    }
  }

}
