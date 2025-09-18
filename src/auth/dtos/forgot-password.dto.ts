import { IsEmail } from 'class-validator';
import { ApiProperty } from '@nestjs/swagger';

export class ForgotPasswordDto {
  @ApiProperty({ description: 'Email de l\'utilisateur pour la réinitialisation du mot de passe', type: String })
  @IsEmail()
  email: string;
}
