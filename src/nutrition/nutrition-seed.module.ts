import { Module } from '@nestjs/common';
import { MongooseModule } from '@nestjs/mongoose';
import { NutritionSeedService } from './nutrition-seed.service';
import { Nutrition, NutritionSchema } from './schemas/nutrition.schema';

@Module({
  imports: [MongooseModule.forFeature([{ name: Nutrition.name, schema: NutritionSchema }])],
  providers: [NutritionSeedService],
  exports: [NutritionSeedService],
})
export class NutritionSeedModule {}
