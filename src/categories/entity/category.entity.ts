<<<<<<< HEAD
import {
  Entity,
  PrimaryGeneratedColumn,
  Column,
  CreateDateColumn,
  UpdateDateColumn,
  OneToMany,
} from "typeorm";
import { Product } from "src/products/entity/product.entity";

@Entity({ name: "categories" })
export class Category {
  @PrimaryGeneratedColumn("uuid")
  id: string;

  @Column({ unique: true })
  name: string;

  @Column({ unique: true })
  slug: string;

  @OneToMany(() => Product, (product) => product.category)
  products: Product[];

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
//   OneToMany,
// } from "typeorm";
// import { Product } from "src/products/entity/product.entity";

// @Entity({ name: "categories" })
// export class Category {
//   @PrimaryGeneratedColumn("uuid")
//   id: string;

//   @Column({ unique: true })
//   name: string;

//   @Column({ unique: true })
//   slug: string;

//   @OneToMany(() => Product, (product) => product.category)
//   products: Product[];

//   @CreateDateColumn()
//   createdAt: Date;

//   @UpdateDateColumn()
//   updatedAt: Date;
// }
>>>>>>> e99e4d8 (product categories features added)
