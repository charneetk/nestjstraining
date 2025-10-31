import { Injectable } from '@nestjs/common';
import { CreateProductDto } from './dto/create-product.dto';
import { UpdateProductDto } from './dto/update-product.dto';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Product } from 'src/entities/products.entity';

@Injectable()
export class ProductsService {
   constructor(
    @InjectRepository(Product)
    private productRepository: Repository<Product>
  ) { }

  create(createProductDto: CreateProductDto) {
    return 'This action adds a new product';
  }

  findAll():Promise<Product[]> {
    return this.productRepository.find({});
  }

  findOne(id: string) : Promise<Product>{
    return this.productRepository.findOne({
      where: { productId: id },
    })
  }

  update(id: number, updateProductDto: UpdateProductDto) {
    return `This action updates a #${id} product`;
  }

  remove(id: number) {
    return `This action removes a #${id} product`;
  }
}
