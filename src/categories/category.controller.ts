import { Controller, Get, Post, Put, Delete, Param, Body } from "@nestjs/common";
import { Category } from "./entity/category.entity";
import { CategoriesService } from "./providers/category.service";
import { CreateCategoryDto } from "./dto/createCategory.dto";
import { UpdateCategoryDto } from "./dto/updateCategory.dto";
import { UseGuards } from "@nestjs/common";
import { JwtAuthGuard } from "src/auth/jwt.Guard";

@Controller("categories")
export class CategoriesController {
    constructor(private readonly categoriesService: CategoriesService) { }

    @UseGuards(JwtAuthGuard)
    @Get()
    getAll(): Promise<Category[]> {
        return this.categoriesService.findAll();
    }

    @Get(":slug")
    getOne(@Param("slug") slug: string): Promise<Category> {
        return this.categoriesService.findOne(slug);
    }

    @Post("create")
    create(@Body() dto: CreateCategoryDto) {

        console.log("dto", dto)
        return this.categoriesService.create(dto);
    }

    @Put(":slug")
    update(@Param("slug") slug: string, @Body() dto: UpdateCategoryDto): Promise<Category> {
        return this.categoriesService.update(slug, dto);
    }

    @Delete(":slug")
    remove(@Param("slug") slug: string): Promise<void> {
        return this.categoriesService.remove(slug);
    }
}
