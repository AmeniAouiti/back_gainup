import { PartialType } from '@nestjs/mapped-types';
import { CreateUserDto } from './create-user.dto';
import { IsOptional, IsString, IsEmail, MinLength } from 'class-validator';
import { ApiProperty } from '@nestjs/swagger';

export class UpdateUserDto extends PartialType(CreateUserDto) {

  @ApiProperty({
    description: 'Le nom complet de l\'utilisateur (optionnel)',
    type: String,
    required: false,
  })
  @IsOptional()
  @IsString()
  name?: string;

  @ApiProperty({
    description: 'L\'adresse email de l\'utilisateur (optionnel)',
    type: String,
    required: false,
  })
  @IsOptional()
  @IsEmail()
  email?: string;

  @ApiProperty({
    description: 'Le mot de passe de l\'utilisateur (optionnel, doit avoir au moins 6 caractères)',
    type: String,
    required: false,
    minLength: 6,
  })
  @IsOptional()
  @IsString()
  @MinLength(6)
  password?: string;

  @ApiProperty({
    description: 'L\'avatar de l\'utilisateur (optionnel)',
    type: String,
    required: false,
  })
  @IsOptional()
  @IsString()
  avatar?: string;
  
}
