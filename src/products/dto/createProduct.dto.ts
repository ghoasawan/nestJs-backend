import {
  IsString,
  IsNotEmpty,
  IsOptional,
  IsNumber,
  IsUUID,
  IsBoolean,
  IsInt,
} from "class-validator";
import { Type } from "class-transformer";

export class CreateProductDto {
  @IsString()
  @IsNotEmpty()
  title: string;

  @IsString()
  @IsNotEmpty()
  slug: string;

  @IsString()
  @IsNotEmpty()
  description: string;

  @Type(()=> Number)
  @IsNumber({ maxDecimalPlaces: 2 })
  price: number;

   @Type(()=> Number)
  @IsOptional()
  @IsNumber({ maxDecimalPlaces: 2 })
  discountPrice?: number;

   @Type(()=> Number)
  @IsInt()
  stock: number;

  @IsOptional()
  @IsBoolean()
  isActive?: boolean;

  @IsOptional()
  @IsUUID()
  categoryId?: string;
}
