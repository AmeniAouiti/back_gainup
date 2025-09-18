import { Injectable } from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { Model } from 'mongoose';
import { Nutrition } from './schemas/nutrition.schema';

@Injectable()
export class NutritionSeedService {
  constructor(@InjectModel(Nutrition.name) private nutritionModel: Model<Nutrition>) {}

  async seed() {
    // Supprimer toutes les données existantes
    await this.nutritionModel.deleteMany({});

    // Ajouter des données d'exemple
    const nutritionData = [
      {
        name: 'Turkey And Avocado Wrap',
        description: 'A delicious wrap with turkey and avocado',
        imageUrl: 'url_to_turkey_avocado_wrap_image',
        calories: 350,
        category: 'Wrap',
      },
      {
        name: 'Delights With Greek Yogurt',
        description: 'A delightful dish with Greek yogurt',
        imageUrl: 'url_to_greek_yogurt_delights_image',
        calories: 200,
        category: 'Yogurt',
      },
      {
        name: 'Delights With Strawberry',
        description: 'A delightful dish with strawberry',
        imageUrl: 'url_to_strawberry_delights_image',
        calories: 250,
        category: 'Fruit',
      },
      {
        name: 'Turkey And Avocado Wrap',
        description: 'A delicious wrap with turkey and avocado',
        imageUrl: 'url_to_turkey_avocado_wrap_image',
        calories: 350,
        category: 'Wrap',
      },
    ];

    await this.nutritionModel.insertMany(nutritionData);
  }
}
