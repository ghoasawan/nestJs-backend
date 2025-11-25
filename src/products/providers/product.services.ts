import { Injectable, NotFoundException } from "@nestjs/common";
import { InjectRepository } from "@nestjs/typeorm";
import { Repository } from "typeorm";
import { Product } from "../entity/product.entity";
import { Category } from "src/categories/entity/category.entity";
import { productImage as Image } from "src/productImage/entity/productImage.entity";
import { CreateProductDto } from "../dto/createProduct.dto";
import { UpdateProductDto } from "../dto/updateProduct.dto";

@Injectable()
export class ProductService {
  constructor(
    @InjectRepository(Product)
    private readonly productRepo: Repository<Product>,

    @InjectRepository(Category)
    private readonly categoryRepo: Repository<Category>,

    @InjectRepository(Image)
    private readonly imageRepo: Repository<Image>,
  ) {}

  async create(dto: CreateProductDto) {
  }


  async findAll() {

  }


  async findOne(id: string) {
  }


//   async update(id: string, dto: UpdateProductDto) {
//     const product = await this.productRepo.findOne({
//       where: { id },
//       relations: ["images", "category"],
//     });

//     if (!product) throw new NotFoundException("Product not found");


//     if (dto.categoryId) {
//       const category = await this.categoryRepo.findOne({
//         where: { id: dto.categoryId },
//       });

//       if (!category)
//         throw new NotFoundException("Category not found");

//       product.category = category;
//     }

//     Object.assign(product, dto);
//     await this.productRepo.save(product);

//     if (dto.images) {
//       await this.imageRepo.delete({ product: { id } });

//       const imageEntities = dto.images.map((path) =>
//         this.imageRepo.create({
//           url: path,
//           product,
//         }),
//       );

//       await this.imageRepo.save(imageEntities);
//       product.images = imageEntities;
//     }

//     return product;
//   }

//   async delete(id: string) {
//     const product = await this.productRepo.findOne({ where: { id } });

//     if (!product) throw new NotFoundException("Product not found");

//     await this.productRepo.delete(id);

//     return { message: "Product deleted successfully" };
//   }


}
