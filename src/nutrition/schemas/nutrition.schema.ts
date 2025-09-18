import { Schema, Prop, SchemaFactory } from '@nestjs/mongoose';
import { Document } from 'mongoose';

@Schema()
export class Nutrition extends Document {
  @Prop({ required: true })
  name: string;

  @Prop({ required: true })
  description: string;

  @Prop({ required: true })
  imageUrl: string;

  @Prop({ required: true })
  calories: number;

  @Prop({ required: true })
  category: string;
}

export const NutritionSchema = SchemaFactory.createForClass(Nutrition);
