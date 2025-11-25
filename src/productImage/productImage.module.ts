import { Module } from "@nestjs/common";
import { TypeOrmModule } from "@nestjs/typeorm";
import { productImage } from "./entity/productImage.entity";


@Module({
  imports: [TypeOrmModule.forFeature([productImage])],
})

export class productImageModule {}