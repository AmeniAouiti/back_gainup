import { Body, Controller, Param, Post, Put, Req, UseGuards } from '@nestjs/common';
import { AuthService } from './auth.service';
import { SignupDto } from './dtos/signup.dto';
import { LoginDto } from './dtos/login.dto';
import { ChangePasswordDto } from './dtos/change-password.dto';
import { ForgotPasswordDto } from './dtos/forgot-password.dto';
import { VerifyOtpDto } from 'src/auth/dtos/VerifyOtpDto';
import { ResetPasswordOtpDto } from './dtos/reset-password-otp';
import { ApiTags, ApiOperation, ApiResponse, ApiBearerAuth } from '@nestjs/swagger';
import { AuthenticationGuard } from 'src/guards/authentication.guard';

@ApiTags('Auth') // Group all authentication endpoints in Swagger
@Controller('auth')
export class AuthController {
  constructor(private readonly authService: AuthService) {}

  @Post('signup')
  @ApiOperation({ summary: 'Register a new user' })
  @ApiResponse({ status: 201, description: 'User successfully registered.' })
  @ApiResponse({ status: 400, description: 'Invalid input data.' })
  async signUp(@Body() signupData: SignupDto) {
    return this.authService.signup(signupData);
  }

  @Post('login')
  @ApiOperation({ summary: 'Login to the application' })
  @ApiResponse({ status: 200, description: 'Login successful, token returned.' })
  @ApiResponse({ status: 401, description: 'Invalid credentials.' })
  async login(@Body() credentials: LoginDto) {
    return this.authService.login(credentials);
  }

  @Post('google-signin')
  @ApiOperation({ summary: 'Sign in using Google' })
  @ApiResponse({ status: 200, description: 'Google sign-in successful.' })
  @ApiResponse({ status: 400, description: 'Google sign-in failed.' })
  async googleSignIn(@Body() body: { idToken: string }) {
    const { idToken } = body;
    try {
      const sessionData = await this.authService.verifyGoogleToken(idToken);
      return {
        message: 'Google sign-in successful',
        ...sessionData,
      };
    } catch (error) {
      return {
        message: 'Google sign-in failed',
        error: error.message,
      };
    }
  }

  @UseGuards(AuthenticationGuard)
  @Put('change-password')
  @ApiBearerAuth()
  @ApiOperation({ summary: 'Change the password' })
  @ApiResponse({ status: 200, description: 'Password successfully changed.' })
  @ApiResponse({ status: 401, description: 'Unauthorized or session expired.' })
  async changePassword(
    @Body() changePasswordDto: ChangePasswordDto,
    @Req() req,
  ) {
    const userId = req.userId; // Extracted from the JWT token
    return this.authService.changePassword(
      userId,
      changePasswordDto.oldPassword,
      changePasswordDto.newPassword,
    );
  }

  @Post('forgot-password')
  @ApiOperation({ summary: 'Send an email to reset the password' })
  @ApiResponse({ status: 200, description: 'Email sent successfully.' })
  @ApiResponse({ status: 404, description: 'User not found.' })
  async forgotPassword(@Body() forgotPasswordDto: ForgotPasswordDto) {
    const response = await this.authService.forgotPassword(forgotPasswordDto.email);
    return response; // Includes userId in the response
  }

  @Post('verify-otp/:userId')
  @ApiOperation({ summary: 'Verify OTP for password reset' })
  @ApiResponse({ status: 200, description: 'OTP verified successfully.' })
  @ApiResponse({ status: 400, description: 'Invalid OTP or incomplete data.' })
  async verifyOtp(@Param('userId') userId: string, @Body() verifyOtpDto: VerifyOtpDto) {
    const { otp } = verifyOtpDto;
    return this.authService.verifyOtp(userId, otp); // Verifies OTP, returns success or failure
  }

  @Post('reset-password/:userId')
  @ApiOperation({ summary: 'Reset the password using OTP' })
  @ApiResponse({ status: 200, description: 'Password reset successfully.' })
  @ApiResponse({ status: 400, description: 'Invalid input data.' })
  async resetPassword(
    @Param('userId') userId: string,
    @Body() resetPasswordDto: ResetPasswordOtpDto,
  ) {
    return this.authService.resetPassword(userId, resetPasswordDto); // Resets the password
  }
}
