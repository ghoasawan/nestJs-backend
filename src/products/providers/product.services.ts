import {
  ConflictException,
  Injectable,
  NotFoundException,
} from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Product } from '../entity/product.entity';
import { CreateProductDto } from '../dto/createProduct.dto';
import { HttpException } from '@nestjs/common';
import { HttpStatus } from '@nestjs/common';

@Injectable()
export class ProductService {
  constructor(
    @InjectRepository(Product)
    private readonly productRepo: Repository<Product>,
  ) { }



  //creating the product
  async create(dto: CreateProductDto, imageUrls: string[]) {
    try {
      const existingProduct = await this.productRepo.findOne({
        where: { slug: dto.slug },
      });

      if (existingProduct) {
        throw new ConflictException("Product already exists");
      }

      const images = imageUrls.map((url) => ({ url }));

      const product = this.productRepo.create({
        ...dto,
        images
      });

      const savedProduct = await this.productRepo.save(product);

      return {
        success: true,
        message: "Product created successfully",
        data: savedProduct,
      };
    } catch (error) {
      console.error("Error creating product:", error);

      throw new HttpException(
        {
          success: false,
          message: "Failed to create product",
          error: error.message || "Unexpected error occurred",
        },
        HttpStatus.INTERNAL_SERVER_ERROR
      );
    }
  }



  // fetching all products with images
  async findAll() {
    try {
      const products = await this.productRepo.find({
        relations: ["images"],
      });

      return {
        success: true,
        message: "Products fetched successfully",
        data: products,
      };

    } catch (error) {
      console.error("Error fetching products:", error);

      throw new HttpException(
        {
          success: false,
          message: "Failed to fetch products",
          error: error.message || "Unexpected error occurred",
        },
        HttpStatus.INTERNAL_SERVER_ERROR,
      );
    }
  }




  // find one product

  async findOne(slug: string) {
    try {
      const product = await this.productRepo.findOne({
        where: { slug },
        relations: ["images"]
      });

      if (!product) {
        throw new NotFoundException(`Product with slug '${slug}' not found`);
      }

      return {
        success: true,
        message: "Product fetched successfully",
        data: product,
      };

    } catch (error) {
      console.error("Error fetching product:", error);

      if (error instanceof HttpException) {
        throw error;
      }

      throw new HttpException(
        {
          success: false,
          message: "Failed to fetch product",
          error: error.message || "Unexpected error occurred",
        },
        HttpStatus.INTERNAL_SERVER_ERROR
      );
    }
  }

}
