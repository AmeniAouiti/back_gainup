import { CreateExerciseDto } from './dto/create-exercise.dto';
import { GeminiService } from 'src/gemini/gemini.service';
import { Injectable } from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { Model } from 'mongoose';
import { WorkoutPlan, WorkoutPlanDocument } from './schemas/workout-plan.schema';

@Injectable()
export class ExerciseService {
  constructor(
    private geminiService: GeminiService,
    @InjectModel(WorkoutPlan.name) private workoutPlanModel: Model<WorkoutPlanDocument>,
  ) {}


  async saveWorkoutPlan(workoutPlan: any): Promise<WorkoutPlanDocument> {
    const createdWorkoutPlan = new this.workoutPlanModel(workoutPlan);
    return createdWorkoutPlan.save();
  }

  async getWorkoutPlanForDay(day: string): Promise<any> {
    const workoutPlan = await this.workoutPlanModel.findOne({ 'data.day': day }).exec();
    if (!workoutPlan) {
      throw new Error('Workout plan not found for the specified day');
    }
    return workoutPlan.data.find(d => d.day === day);
  }
}
