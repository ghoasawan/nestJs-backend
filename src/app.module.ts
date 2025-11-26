import { Module } from '@nestjs/common';
import { AuthModule } from './auth/auth.module';
import { DatabaseModule } from './database/dataBase.module';
import { userModule } from './user/user.module';
import { productModule } from './products/product.module';
import { CategoriesModule } from './categories/category.module';
import { productImageModule } from './productImage/productImage.module';



@Module({
  imports: [AuthModule, DatabaseModule, userModule, CategoriesModule, productModule, productImageModule],
  exports: []
})
export class AppModule { }
