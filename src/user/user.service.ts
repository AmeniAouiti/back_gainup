import { Injectable, BadRequestException, InternalServerErrorException, Logger } from '@nestjs/common';
import { Cron } from '@nestjs/schedule';
import { InjectModel } from '@nestjs/mongoose';
import { Model, Types } from 'mongoose';
import * as bcrypt from 'bcrypt';
import * as mongoose from 'mongoose';
import { CreateUserDto } from './dto/create-user.dto';
import { UpdateUserDto } from './dto/update-user.dto';
import { user } from 'src/user/Schemas/user.shema';
import { GeminiService } from 'src/gemini/gemini.service';

@Injectable()
export class UserService {
  private readonly logger = new Logger(UserService.name);

  constructor(
    @InjectModel('user') private readonly userModel: Model<user>,
    private readonly geminiService: GeminiService,
  ) {}

  async create(createUserDto: CreateUserDto): Promise<any> {
    const { email, password, confirmPassword, name } = createUserDto;

    if (!email || !password || !name || !confirmPassword) {
      throw new BadRequestException('All fields are required');
    }

    if (password !== confirmPassword) {
      throw new BadRequestException('Passwords do not match');
    }

    const emailInUse = await this.userModel.findOne({ email }).lean();
    if (emailInUse) {
      throw new BadRequestException('Email already in use');
    }

    const hashedPassword = await bcrypt.hash(password, 10);
    const defaultRoleId = new mongoose.Types.ObjectId("609d1e90fdb3a2421cfa7d55");

    try {
      const newUser = await this.userModel.create({
        name,
        email,
        password: hashedPassword,
        roleId: defaultRoleId,
      });

      return {
        message: 'User registered successfully',
        userId: newUser._id.toString(),
      };
    } catch (error) {
      console.error('Error creating user:', error);
      if (error instanceof mongoose.Error.ValidationError) {
        throw new BadRequestException(error.message);
      }
      throw new InternalServerErrorException('Failed to signup user');
    }
  }

  async findAll(): Promise<user[]> {
    return this.userModel.find().exec();
  }

  async update(id: string, updateUserDto: UpdateUserDto, avatarFile?: Express.Multer.File): Promise<user> {
    if (!Types.ObjectId.isValid(id)) {
      throw new BadRequestException('Invalid ID format');
    }

    const user = await this.userModel.findById(id);
    if (!user) {
      throw new BadRequestException('User not found');
    }

    if (avatarFile) {
      user.avatar = avatarFile.buffer;
    }

    try {
      Object.assign(user, updateUserDto);
      return await user.save();
    } catch (error) {
      throw new InternalServerErrorException('Failed to update user');
    }
  }

  async remove(id: string): Promise<user> {
    return this.userModel.findByIdAndDelete(id).exec();
  }

  async generateUserWorkoutPlan(userId: string): Promise<any> {
    if (!Types.ObjectId.isValid(userId)) {
      throw new BadRequestException('Invalid user ID');
    }

    const user = await this.userModel.findById(userId).exec();
    if (!user) {
      throw new Error('User not found');
    }

    const userPreferences = {
      goal: user.goal,
      totalDays: 7,
    };

    const workoutPlan = await this.geminiService.generateUserWorkoutPlan(userPreferences);
    user.workoutPlan = workoutPlan;
    await user.save();

    return workoutPlan;
  }

  async generateUserDietPlan(userId: string): Promise<any> {
    if (!Types.ObjectId.isValid(userId)) {
      throw new BadRequestException('Invalid user ID');
    }

    const user = await this.userModel.findById(userId).exec();
    if (!user) {
      throw new Error('User not found');
    }

    const userPreferences = {
      goal: user.goal,
      totalDays: 7,
    };

    const dietPlan = await this.geminiService.generateUserDietPlan(userPreferences);
    user.dietPlan = dietPlan;
    await user.save();

    return dietPlan;
  }

  async findOne(userId: string): Promise<user> {
    if (!Types.ObjectId.isValid(userId)) {
      throw new BadRequestException('Invalid user ID');
    }

    const user = await this.userModel.findById(userId).exec();
    if (!user) {
      throw new Error('User not found');
    }

    return user;
  }

  async getWorkoutPlanByDay(userId: string, day: string): Promise<any> {
    if (!Types.ObjectId.isValid(userId)) {
      throw new BadRequestException('Invalid user ID');
    }
  
    const user = await this.userModel.findById(userId).exec();
    if (!user) {
      throw new Error('User not found');
    }
  
    const workoutPlan = user.workoutPlan;
    if (!workoutPlan) {
      throw new Error('Workout plan not found for the user');
    }
  
    const workoutForDay = workoutPlan.find(plan => plan.day.toLowerCase() === day.toLowerCase());
    if (!workoutForDay) {
      throw new Error('Workout plan not found for the specified day');
    }
  
    return workoutForDay;
  }
  
  async getDietPlanByDay(userId: string, day: string): Promise<any> {
    if (!Types.ObjectId.isValid(userId)) {
      throw new BadRequestException('Invalid user ID');
    }
  
    const user = await this.userModel.findById(userId).exec();
    if (!user) {
      throw new Error('User not found');
    }
  
    const dietPlan = user.dietPlan;
    if (!dietPlan) {
      throw new Error('Diet plan not found for the user');
    }
  
    const dietForDay = dietPlan.find(plan => plan.day.toLowerCase() === day.toLowerCase());
    if (!dietForDay) {
      throw new Error('Diet plan not found for the specified day');
    }
  
    return dietForDay;
  }
  

  @Cron('0 0 * * 0')
  async updateWeeklyPlans() {
    const users = await this.userModel.find().exec();
    for (const user of users) {
      const workoutPlan = await this.generateUserWorkoutPlan(user._id.toString());
      const dietPlan = await this.generateUserDietPlan(user._id.toString());

      // Here you can implement the logic to send the plans to the frontend
      // For example, you could use a notification service or a websocket to send the plans to the user
      this.logger.debug(`Weekly plans updated for user ${user._id}:`, { workoutPlan, dietPlan });
    }
  }
}
