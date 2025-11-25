
<<<<<<< HEAD
import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { Product } from './entity/product.entity';


@Module({
  controllers: [],
  providers: [],
  imports: [TypeOrmModule.forFeature([Product])],
})
export class productModule {}
=======
// import { Module } from '@nestjs/common';
// import { TypeOrmModule } from '@nestjs/typeorm';
// import { Product } from './entity/product.entity';


// @Module({
//   controllers: [],
//   providers: [],
//   imports: [TypeOrmModule.forFeature([Product])],
// })
// export class productModule {}
>>>>>>> e99e4d8 (product categories features added)
