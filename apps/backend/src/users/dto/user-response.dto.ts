import { ApiProperty } from '@nestjs/swagger';

export class ProfileResponseDto {
  @ApiProperty({ description: 'Profile ID' })
  id: string;

  @ApiProperty({ description: 'User bio', required: false })
  bio?: string;

  @ApiProperty({ description: 'User avatar URL', required: false })
  avatar?: string;

  @ApiProperty({ description: 'User phone number', required: false })
  phoneNumber?: string;

  @ApiProperty({ description: 'User address', required: false })
  address?: string;

  @ApiProperty({ description: 'User birth date', required: false })
  birthDate?: Date;
}

export class UserResponseDto {
  @ApiProperty({ description: 'User ID' })
  id: string;

  @ApiProperty({ description: 'User email' })
  email: string;

  @ApiProperty({ description: 'User first name' })
  firstName: string;

  @ApiProperty({ description: 'User last name' })
  lastName: string;

  @ApiProperty({ description: 'User active status' })
  isActive: boolean;

  @ApiProperty({ description: 'User creation date' })
  createdAt: Date;

  @ApiProperty({ description: 'User last update date' })
  updatedAt: Date;

  @ApiProperty({ description: 'User last login date', required: false })
  lastLoginAt?: Date;

  @ApiProperty({ description: 'User profile', type: ProfileResponseDto, required: false })
  profile?: ProfileResponseDto;
}