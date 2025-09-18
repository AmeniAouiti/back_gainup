import { IsEmail, IsNotEmpty, IsString, MinLength, Matches } from 'class-validator';
import { ApiProperty } from '@nestjs/swagger';

export class CreateUserDto {
  
  @ApiProperty({
    description: 'L\'adresse email de l\'utilisateur',
    type: String,
  })
  @IsEmail()
  email: string;

  @ApiProperty({
    description: 'Le mot de passe de l\'utilisateur (doit avoir au moins 6 caractères)',
    type: String,
    minLength: 6,
  })
  @IsString()
  @MinLength(6) // Longueur minimum du mot de passe
  password: string;

  @ApiProperty({
    description: 'La confirmation du mot de passe de l\'utilisateur',
    type: String,
  })
  @IsString()
  confirmPassword: string;

  @ApiProperty({
    description: 'Le nom complet de l\'utilisateur',
    type: String,
  })
  @IsString()
  name: string;
}
