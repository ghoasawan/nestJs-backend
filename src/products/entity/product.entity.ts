<<<<<<< HEAD
import {
  Entity,
  PrimaryGeneratedColumn,
  Column,
  CreateDateColumn,
  UpdateDateColumn,
  ManyToOne,
  OneToMany,
  JoinColumn,
} from 'typeorm';
import { Category } from 'src/categories/entity/category.entity';
import { productImage } from 'src/productImage/entity/productImage.entity';

@Entity({ name: 'products' })
export class Product {
  @PrimaryGeneratedColumn('uuid')
  id: string;

  @Column()
  title: string;

  @Column({ unique: true })
  slug: string;

  @Column({ type: 'text' })
  description: string;

  @Column({ type: 'int' })
  price: number;

  @Column({ type: 'int' })
  discountPrice: number | null;

  @Column({ type: 'int' })
  stock: number;

  @Column({ default: true })
  isActive: boolean;

  @ManyToOne(() => Category, (category) => category.products, {
    onDelete: 'SET NULL',
  })
  @JoinColumn({ name: 'categoryId' })
  category: Category;

  @Column({ nullable: true })
  categoryId: string;

  @OneToMany(() => productImage, (image) => image.product, { cascade: true })
  images: productImage[];

  @CreateDateColumn()
  createdAt: Date;

  @UpdateDateColumn()
  updatedAt: Date;
}
=======
// import {
//   Entity,
//   PrimaryGeneratedColumn,
//   Column,
//   CreateDateColumn,
//   UpdateDateColumn,
//   ManyToOne,
//   OneToMany,
//   JoinColumn,
// } from "typeorm";
// import { Category } from "src/categories/entity/category.entity";
// import { Image } from "src/productImage/entity/productImage.entity";



// @Entity({ name: "products" })
// export class Product {
//   @PrimaryGeneratedColumn("uuid")
//   id: string;

//   @Column()
//   title: string;

//   @Column({ unique: true })
//   slug: string;

//   @Column({ type: "text" })
//   description: string;

//   @Column({ type: "decimal", precision: 10, scale: 2 })
//   price: number;

//   @Column({ type: "decimal", precision: 10, scale: 2, nullable: true })
//   discountPrice: number | null;

//   @Column({ unique: true })
//   sku: string;

//   @Column({ type: "int" })
//   stock: number;

//   @Column({ default: true })
//   isActive: boolean;

//   @ManyToOne(() => Category, (category) => category.products, { onDelete: "SET NULL" })
//   @JoinColumn({ name: "categoryId" })
//   category: Category;

//   @Column({ nullable: true })
//   categoryId: string;

//   @OneToMany(() => Image, (image) => image.product, { cascade: true })
//   images: Image[];

//   @CreateDateColumn()
//   createdAt: Date;

//   @UpdateDateColumn()
//   updatedAt: Date;
// }
>>>>>>> e99e4d8 (product categories features added)
