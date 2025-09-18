import { IsEmail, IsString } from 'class-validator';
import { ApiProperty } from '@nestjs/swagger';

export class LoginDto {
  @ApiProperty({ description: 'L\'email de l\'utilisateur', type: String })
  @IsEmail()
  email: string;

  @ApiProperty({ description: 'Le mot de passe de l\'utilisateur', type: String })
  @IsString()
  password: string;
}
