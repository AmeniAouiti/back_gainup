import { IsString, Matches } from 'class-validator';
import { ApiProperty } from '@nestjs/swagger';

export class ResetPasswordDto {

  @ApiProperty({
    description: 'Le code OTP envoyé à l\'utilisateur pour réinitialiser le mot de passe (doit contenir exactement 4 chiffres)',
    type: String,
    pattern: '^[0-9]{4}$',  // Optionnel: spécifie le format attendu
  })
  @IsString()
  @Matches(/^\d{4}$/, { message: 'OTP must contain only digits' })
  otp: string;
}
