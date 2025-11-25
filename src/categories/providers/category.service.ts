
import {
  ConflictException,
  Injectable,
  NotFoundException,
} from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Category } from '../entity/category.entity';
import { CreateCategoryDto } from '../dto/createCategory.dto';
import { UpdateCategoryDto } from '../dto/updateCategory.dto';

@Injectable()
export class CategoriesService {
  constructor(
    @InjectRepository(Category)
    private readonly categoryRepository: Repository<Category>,
  ) {}

  //find All method
  async findAll(): Promise<Category[]> {
    return this.categoryRepository.find();
  }

  //find category
  async findOne(slug: string): Promise<Category> {
    const category = await this.categoryRepository.findOne({ where: { slug } });

    if (!category) throw new NotFoundException('Category not found');
    return category;
  }

  //create Category
  async create(dto: CreateCategoryDto): Promise<Category> {
    const existingCategory = await this.categoryRepository.findOne({
      where: { slug: dto.slug },
    });

    if (existingCategory) {
      throw new ConflictException('Category already exists');
    }

    const category = this.categoryRepository.create(dto);
    return this.categoryRepository.save(category);
  }

  //update category
  async update(id: string, dto: UpdateCategoryDto): Promise<Category> {
    const category = await this.findOne(id);
    if (!category) throw new NotFoundException("Category doesn't exist");

    Object.assign(category, dto);
    return this.categoryRepository.save(category);
  }

  //delete category
  async remove(id: string): Promise<void> {
    const category = await this.findOne(id);
    throw new NotFoundException("Category doesn't exist");

    await this.categoryRepository.remove(category);
  }
}
