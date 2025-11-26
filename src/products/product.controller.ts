import { Cloudinary } from './../../node_modules/cloudinary-core/cloudinary-core.d';
import {
  Controller,
  Get,
  Post,
  Param,
  Body,
  UseInterceptors,
  UploadedFiles,
  Query,
  ParseIntPipe,
} from "@nestjs/common";
import { ProductService } from "./providers/product.services";
import { CreateProductDto } from "./dto/createProduct.dto";
import { FilesInterceptor } from "@nestjs/platform-express";
import { CloudinaryService } from 'src/cloudinary/cloudinary.service';


@Controller("products")
export class ProductController {
  constructor(private readonly productService: ProductService,
    private readonly cloudinaryService: CloudinaryService
  ) { }



  @Post("create")
  @UseInterceptors(FilesInterceptor("images"))
  async create(@Body() dto: CreateProductDto, @UploadedFiles() files: Array<Express.Multer.File>) {
    const results = await this.cloudinaryService.uploadMultiple(files);
    const imageUrls = results.map((r) => r.secure_url);
    return this.productService.create(dto, imageUrls);
  }


  @Get("all")
  async findAll(@Query('page') page: ParseIntPipe, @Query('limit') limit: ParseIntPipe) {
    return this.productService.findAll();
  }


  @Get(":slug")
  async findOne(@Param("slug") slug: string) {
    return this.productService.findOne(slug);
  }


}
