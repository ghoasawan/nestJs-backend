// import { Injectable, NotFoundException } from "@nestjs/common";
// import { InjectRepository } from "@nestjs/typeorm";
// import { Repository } from "typeorm";
// import { Category } from "../entity/category.entity";
// import { CreateCategoryDto } from "../dto/createCategory.dto";
// import { UpdateCategoryDto } from "../dto/updateCategory.dto";



// @Injectable()
// export class CategoriesService {
//     constructor(
//         @InjectRepository(Category)
//         private readonly categoryRepository: Repository<Category>,
//     ) { }

//     async findAll(): Promise<Category[]> {
//         return this.categoryRepository.find({ relations: ["products"] });
//     }

//     async findOne(id: string): Promise<Category> {
//         const category = await this.categoryRepository.findOne({ where: { id } });
//         if (!category) throw new NotFoundException("Category not found");
//         return category;
//     }



//     async create(dto: CreateCategoryDto) {
//         const existingCategory = await this.categoryRepository.findOne({ where: { slug: dto.slug } });

//         if (existingCategory) {
//             throw new Error("Category already exists");
//         }

//         const category = this.categoryRepository.create(dto);
//         const newCategory =this.categoryRepository.save(category);

//         return {
//             category:{category},
//             message:"Category created Successfully"
//         };
//     }

//     async update(id: string, dto: UpdateCategoryDto): Promise<Category> {
//         const category = await this.findOne(id);
//         Object.assign(category, dto);
//         return this.categoryRepository.save(category);
//     }

//     async remove(id: string): Promise<void> {
//         const category = await this.findOne(id);
//         await this.categoryRepository.remove(category);
//     }
// }
