import { Injectable } from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { Model } from 'mongoose';
import { Nutrition } from './schemas/nutrition.schema';

@Injectable()
export class NutritionService {
  constructor(@InjectModel(Nutrition.name) private nutritionModel: Model<Nutrition>) {}

  async create(createNutritionDto: any): Promise<Nutrition> {
    const createdNutrition = new this.nutritionModel(createNutritionDto);
    return createdNutrition.save();
  }

  async findAll(): Promise<Nutrition[]> {
    return this.nutritionModel.find().exec();
  }

  async findOne(id: string): Promise<Nutrition> {
    return this.nutritionModel.findById(id).exec();
  }

  async update(id: string, updateNutritionDto: any): Promise<Nutrition> {
    return this.nutritionModel.findByIdAndUpdate(id, updateNutritionDto, { new: true }).exec();
  }

  async remove(id: string): Promise<Nutrition> {
    return this.nutritionModel.findByIdAndDelete(id).exec();
  }
}
