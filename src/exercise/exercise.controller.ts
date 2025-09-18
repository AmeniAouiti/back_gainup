import { Controller, Get, Post, Body, Param, Put, HttpException, HttpStatus, Query } from '@nestjs/common';
import { ExerciseService } from './exercise.service';
import { GeminiService } from 'src/gemini/gemini.service';
import { SeedService } from './seed.service';


@Controller('exercise')
export class ExerciseController {
  constructor(
    private readonly exerciseService: ExerciseService,
    private readonly geminiService: GeminiService, 
    private seedService: SeedService
  ) {}


  
 

  @Get('plan')
  async getWorkoutPlan(@Query('day') day: string) {
    try {
      const workoutPlan = await this.exerciseService.getWorkoutPlanForDay(day);
      return { success: true, data: workoutPlan };
    } catch (error) {
      throw new HttpException('Failed to retrieve workout plan', HttpStatus.INTERNAL_SERVER_ERROR);
    }
  }
}
