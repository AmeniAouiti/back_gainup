import { Module } from '@nestjs/common';
import { AppController } from './app.controller';
import { AppService } from './app.service';
import { AuthModule } from './auth/auth.module';
import { MongooseModule } from '@nestjs/mongoose';
import { JwtModule } from '@nestjs/jwt';
import { ConfigModule, ConfigService } from '@nestjs/config';
import { RolesModule } from './roles/roles.module';
import { UserModule } from './user/user.module';
import { ExerciseModule } from './exercise/exercise.module';
import { SeedModule } from './exercise/seed.module';
import { NutritionSeedModule } from './nutrition/nutrition-seed.module';
import { NutritionModule } from './nutrition/nutrition.module';
import config from './config/config';
import { MulterModule } from '@nestjs/platform-express';  // Add this import
import { diskStorage } from 'multer'; // Import diskStorage for file configuration
import { GeminiService } from './gemini/gemini.service';
import * as path from 'path'; // For file path configuration
import { ScheduleModule } from '@nestjs/schedule';

@Module({
  imports: [
    ConfigModule.forRoot({
      isGlobal: true,
      cache: true,
      load: [config],
    }),
    JwtModule.registerAsync({
      imports: [ConfigModule],
      useFactory: async (config) => ({
        secret: config.get('jwt.secret'),
      }),
      global: true,
      inject: [ConfigService],
    }),
    MongooseModule.forRootAsync({
      imports: [ConfigModule],
      useFactory: async (config) => ({
        uri: config.get('database.connectionString'),
      }),
      inject: [ConfigService],
    }),
    ScheduleModule.forRoot(),
    MulterModule.register({
      storage: diskStorage({
        destination: './uploads', // Folder to store uploaded files
        filename: (req, file, callback) => {
          const filename = `${Date.now()}-${file.originalname}`;
          callback(null, filename); // Ensure unique filenames
        },
      }),
      limits: {
        fileSize: 5 * 1024 * 1024,  // Limit file size to 5MB
      },
    }),
    AuthModule,
    RolesModule,
    UserModule,
    ExerciseModule,
    SeedModule,
    NutritionModule,
    NutritionSeedModule,

  ],
  controllers: [AppController],
  providers: [AppService],
})
export class AppModule {}
