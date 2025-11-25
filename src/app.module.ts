import { Module } from '@nestjs/common';
import { AuthModule } from './auth/auth.module';
import { DatabaseModule } from './database/dataBase.module';
import { userModule } from './user/user.module';
<<<<<<< HEAD
import { productModule } from './products/product.module';
import { CategoriesModule } from './categories/category.module';
import { productImageModule } from './productImage/productImage.module';
=======
// import { CategoriesModule } from './categories/category.module';
>>>>>>> e99e4d8 (product categories features added)

@Module({
  imports: [AuthModule, DatabaseModule, userModule, CategoriesModule, productModule, productImageModule],
  exports:[]
})
export class AppModule {}
