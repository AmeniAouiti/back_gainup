import { Schema, Prop, SchemaFactory } from '@nestjs/mongoose';

import { Document } from 'mongoose';

export type WorkoutPlanDocument = WorkoutPlan & Document;

@Schema()
export class WorkoutPlan {
  @Prop({ required: true })
  goal: string;

  @Prop({ required: true })
  totalDays: number;

  @Prop({ type: Array, required: true })
  data: Array<{
	day: string;
	exercises: Array<{
	  name: string;
	  description: string;
	  imageUrl: string;
	  duration: number;
	  calories: number;
	}>;
  }>;
}

export const WorkoutPlanSchema = SchemaFactory.createForClass(WorkoutPlan);
