import { IsEmail, IsString, Matches, MinLength, IsOptional } from 'class-validator';
import { ApiProperty } from '@nestjs/swagger';

export class SignupDto {
  @ApiProperty({ description: 'Nom de l\'utilisateur', type: String })
  @IsString()
  name: string;

  @ApiProperty({ description: 'Email de l\'utilisateur', type: String })
  @IsEmail()
  email: string;

  @ApiProperty({ 
    description: 'Mot de passe de l\'utilisateur (doit contenir au moins un chiffre)', 
    type: String, 
    minLength: 6 
  })
  @IsString()
  @MinLength(6)
  @Matches(/^(?=.*[0-9])/, { message: 'Password must contain at least one number' })
  password: string;

  @ApiProperty({ 
    description: 'Confirmer le mot de passe', 
    type: String, 
    minLength: 6 
  })
  @IsString()
  @MinLength(6)
  @Matches(/^(?=.*[0-9])/, { message: 'Password must contain at least one number' })
  confirmPassword: string;

  @ApiProperty({ 
    description: 'Identifiant du rôle de l\'utilisateur (facultatif)', 
    type: String, 
    required: false 
  })
  @IsOptional() 
  @IsString()
  roleId?: string;  // Rôle optionnel
}
