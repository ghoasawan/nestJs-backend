// import {
//   Entity,
//   PrimaryGeneratedColumn,
//   Column,
//   ManyToOne,
//   CreateDateColumn,
//   JoinColumn,
// } from "typeorm";
// import { Product } from "src/products/entity/product.entity";

// @Entity({ name: "images" })
// export class Image {
//   @PrimaryGeneratedColumn("uuid")
//   id: string;

//   @Column()
//   url: string;

//   @Column({ nullable: true })
//   alt: string;

//   @Column({ default: false })
//   isPrimary: boolean;

//   @Column({ type: "int", default: 0 })
//   position: number;

//   @ManyToOne(() => Product, (product) => product.images, { onDelete: "CASCADE" })
//   @JoinColumn({ name: "productId" })
//   product: Product;

//   @Column()
//   productId: string;

//   @CreateDateColumn()
//   createdAt: Date;
// }
