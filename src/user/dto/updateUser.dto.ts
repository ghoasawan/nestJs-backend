import { PartialType } from '@nestjs/mapped-types';
import { CreateUserDto } from '../dto/createUser.dto';
import { IsEnum, IsOptional, IsString, Length } from 'class-validator';
import { UserRole } from '../entity/user.entity';

export class UpdateUserDto extends PartialType(CreateUserDto) {
  @IsOptional()
  @IsEnum(UserRole)
  role?: UserRole;

  @IsOptional()
  @IsString()
  @Length(1, 200)
  address?: string;
}
