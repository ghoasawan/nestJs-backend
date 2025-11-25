import { Module } from '@nestjs/common';
import { AuthModule } from './auth/auth.module';
import { DatabaseModule } from './database/dataBase.module';
import { userModule } from './user/user.module';
// import { CategoriesModule } from './categories/category.module';

@Module({
  imports: [AuthModule, DatabaseModule, userModule],
  exports:[]
})
export class AppModule {}
