import {
  Controller,
  Get,
  Post,
  Body,
  Patch,
  Param,
  Delete,
  UseInterceptors,
  UploadedFile,
  UseGuards,
} from '@nestjs/common';
import { UserService } from './user.service';
import { CreateUserDto } from './dto/create-user.dto';
import { UpdateUserDto } from './dto/update-user.dto';
import { ApiTags, ApiOperation, ApiResponse, ApiParam } from '@nestjs/swagger';
import { FileInterceptor } from '@nestjs/platform-express';
import { diskStorage } from 'multer';
import { extname } from 'path';
import { User } from 'src/auth/schemas/user.schema'; // Ensure this import points to the correct User schema
import { user } from './Schemas/user.shema';
import { AuthenticationGuard } from 'src/guards/authentication.guard';
import { AuthorizationGuard } from 'src/guards/authorization.guard';

// Multer file filter and storage configuration
const avatarFileFilter = (req, file, callback) => {
  const allowedFileTypes = /jpeg|jpg|png/;
  const extnameIsValid = allowedFileTypes.test(extname(file.originalname).toLowerCase());

  if (!extnameIsValid) {
    return callback(new Error('Only image files (jpg, jpeg, png) are allowed'), false);
  }

  callback(null, true);
};

@ApiTags('Users')
@Controller('user')
export class UserController {
  constructor(private readonly userService: UserService) {}

  @Post()
  @ApiOperation({ summary: 'Create a new user' })
  @ApiResponse({ status: 201, description: 'User successfully created.' })
  @ApiResponse({ status: 400, description: 'Invalid data provided.' })
  create(@Body() createUserDto: CreateUserDto) {
    return this.userService.create(createUserDto);
  }

  @Get()
  @ApiOperation({ summary: 'Retrieve all users' })
  @ApiResponse({ status: 200, description: 'Successfully retrieved the list of users.' })
  findAll() {
    return this.userService.findAll();
  }

  @Get(':id')
  @ApiOperation({ summary: 'Retrieve a user by ID' })
  @ApiParam({ name: 'id', description: 'User identifier', type: String })
  @ApiResponse({ status: 200, description: 'User found.' })
  @ApiResponse({ status: 404, description: 'User not found.' })
  findOne(@Param('id') id: string) {
    return this.userService.findOne(id);
  }

  @Patch(':id')
  @UseInterceptors(
    FileInterceptor('avatar', {
      fileFilter: avatarFileFilter,
    })
  )
  @ApiOperation({ summary: 'Update user' })
  @ApiResponse({ status: 200, description: 'User updated successfully.' })
  @ApiResponse({ status: 400, description: 'Bad request.' })
  async update(
    @Param('id') id: string,
    @Body() updateUserDto: UpdateUserDto,
    @UploadedFile() avatarFile: Express.Multer.File,
  ): Promise<user> {
    console.log('Request body:', updateUserDto);
    console.log('File uploaded:', avatarFile);

    // Pass avatarFile as binary data to the service
    return this.userService.update(id, updateUserDto, avatarFile);
  }

  @Delete(':id')
  @ApiOperation({ summary: 'Delete a user' })
  @ApiParam({ name: 'id', description: 'User identifier', type: String })
  @ApiResponse({ status: 200, description: 'User deleted successfully.' })
  @ApiResponse({ status: 404, description: 'User not found.' })
  remove(@Param('id') id: string) {
    return this.userService.remove(id);
  }

  @Post(':id/workout-plan')
  @ApiOperation({ summary: 'Generate workout plan for a user' })
  @ApiParam({ name: 'id', required: true, description: 'User ID' })
  @ApiResponse({ status: 201, description: 'Workout plan generated successfully.' })
  async generateWorkoutPlan(@Param('id') id: string) {
    return this.userService.generateUserWorkoutPlan(id);
  }

  @Post(':id/diet-plan')
  @ApiOperation({ summary: 'Generate diet plan for a user' })
  @ApiParam({ name: 'id', required: true, description: 'User ID' })
  @ApiResponse({ status: 201, description: 'Diet plan generated successfully.' })
  async generateDietPlan(@Param('id') id: string) {
    return this.userService.generateUserDietPlan(id);
  }

  @Get(':id/workout-plan')
  @ApiOperation({ summary: 'Fetch workout plan for a user' })
  @ApiParam({ name: 'id', required: true, description: 'User ID' })
  @ApiResponse({ status: 200, description: 'Workout plan fetched successfully.' })
  async getWorkoutPlan(@Param('id') id: string) {
    const user = await this.userService.findOne(id);
    return user.workoutPlan;
  }

  @Get(':id/diet-plan')
  @ApiOperation({ summary: 'Fetch diet plan for a user' })
  @ApiParam({ name: 'id', required: true, description: 'User ID' })
  @ApiResponse({ status: 200, description: 'Diet plan fetched successfully.' })
  async getDietPlan(@Param('id') id: string) {
    const user = await this.userService.findOne(id);
    return user.dietPlan;
  }

  @Get(':id/workout-plan/day/:day')
  @ApiOperation({ summary: 'Fetch workout plan for a user by day' })
  @ApiParam({ name: 'id', required: true, description: 'User ID' })
  @ApiParam({ name: 'day', required: true, description: 'Day name (e.g., Monday, Tuesday)' })
  @ApiResponse({ status: 200, description: 'Workout plan fetched successfully.' })
  @ApiResponse({ status: 404, description: 'Workout plan not found.' })
  async getWorkoutPlanByDay(@Param('id') id: string, @Param('day') day: string) {
    return this.userService.getWorkoutPlanByDay(id, day);
  }

  @Get(':id/diet-plan/day/:day')
  @ApiOperation({ summary: 'Fetch diet plan for a user by day' })
  @ApiParam({ name: 'id', required: true, description: 'User ID' })
  @ApiParam({ name: 'day', required: true, description: 'Day name (e.g., Monday, Tuesday)' })
  @ApiResponse({ status: 200, description: 'Diet plan fetched successfully.' })
  @ApiResponse({ status: 404, description: 'Diet plan not found.' })
  async getDietPlanByDay(@Param('id') id: string, @Param('day') day: string) {
    return this.userService.getDietPlanByDay(id, day);
  }

}
