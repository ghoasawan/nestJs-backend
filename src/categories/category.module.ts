<<<<<<< HEAD
import { Module } from "@nestjs/common";
import { TypeOrmModule } from "@nestjs/typeorm";
import { Category } from "./entity/category.entity";
import { CategoriesService } from "./providers/category.service";
import { CategoriesController } from "./category.controller";
import { productModule } from "src/products/product.module";


@Module({
    imports: [TypeOrmModule.forFeature([Category]), productModule],
    providers: [CategoriesService],
    controllers: [CategoriesController],
    exports: []
})
export class CategoriesModule { }
=======
// import { Module } from "@nestjs/common";
// import { TypeOrmModule } from "@nestjs/typeorm";
// import { Category } from "./entity/category.entity";
// import { CategoriesService } from "./providers/category.service";
// import { CategoriesController } from "./category.controller";
// import { productModule } from "src/products/product.module";


// @Module({
//     imports: [TypeOrmModule.forFeature([Category]), productModule],
//     providers: [CategoriesService],
//     controllers: [CategoriesController],
//     exports: []
// })
// export class CategoriesModule { }
>>>>>>> e99e4d8 (product categories features added)
