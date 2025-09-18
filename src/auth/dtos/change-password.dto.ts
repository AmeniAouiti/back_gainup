import { IsString, Matches, MinLength } from 'class-validator';
import { ApiProperty } from '@nestjs/swagger';

export class ChangePasswordDto {
  @ApiProperty({ description: 'Mot de passe actuel de l\'utilisateur', type: String })
  @IsString()
  oldPassword: string;

  @ApiProperty({ 
    description: 'Nouveau mot de passe de l\'utilisateur (doit contenir au moins un chiffre)', 
    type: String, 
    minLength: 6 
  })
  @IsString()
  @MinLength(6)
  @Matches(/^(?=.*[0-9])/, { message: 'Password must contain at least one number' })
  newPassword: string;
}
