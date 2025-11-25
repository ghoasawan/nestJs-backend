import {
  Controller,
  Get,
  Post,
  Patch,
  Delete,
  Param,
  Body,
  ParseUUIDPipe,
  HttpCode,
  HttpStatus,
} from "@nestjs/common";
import { ProductService } from "./providers/product.services";
import { CreateProductDto } from "./dto/createProduct.dto";
import { UpdateProductDto } from "./dto/updateProduct.dto";


@Controller("products")
export class ProductController {
  constructor(private readonly productService: ProductService) {}

  @Post()
  async create(@Body() dto: CreateProductDto) {
    return this.productService.create(dto);
  }


  @Get()
  async findAll() {
    return this.productService.findAll();
  }


  @Get(":id")
  async findOne(@Param("id", new ParseUUIDPipe()) id: string) {
    return this.productService.findOne(id);
  }


//   @Patch(":id")
//   async update(
//     @Param("id", new ParseUUIDPipe()) id: string,
//     @Body() dto: UpdateProductDto
//   ) {
//     return this.productService.update(id, dto);
//   }


//   @Delete(":id")
//   @HttpCode(HttpStatus.NO_CONTENT)
//   async delete(@Param("id", new ParseUUIDPipe()) id: string) {
//     return this.productService.delete(id);
//   }
}
