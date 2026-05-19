import { Injectable, NotFoundException } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';
import { CreateProductDto } from './dto/create-product.dto';
import { UpdateProductDto } from './dto/update-product.dto';

const PRODUCT_RELATIONS = {
  ingredients: true,
  extraGroups: {
    include: { options: { orderBy: { sortOrder: 'asc' as const } } },
    orderBy: { sortOrder: 'asc' as const },
  },
};

@Injectable()
export class ProductsService {
  constructor(private readonly prisma: PrismaService) {}

  findAll(categoryId?: string) {
    return this.prisma.product.findMany({
      where: { available: true, ...(categoryId ? { categoryId } : {}) },
      include: PRODUCT_RELATIONS,
      orderBy: { sortOrder: 'asc' },
    });
  }

  async findOne(id: string) {
    const product = await this.prisma.product.findUnique({
      where: { id },
      include: PRODUCT_RELATIONS,
    });
    if (!product) throw new NotFoundException(`Product ${id} not found`);
    return product;
  }

  create(dto: CreateProductDto) {
    const { ingredients, extraGroups, ...productData } = dto;

    return this.prisma.$transaction(async (tx) => {
      return tx.product.create({
        data: {
          ...productData,
          ingredients: ingredients?.length
            ? { create: ingredients }
            : undefined,
          extraGroups: extraGroups?.length
            ? {
                create: extraGroups.map(({ options, ...group }) => ({
                  ...group,
                  options: { create: options },
                })),
              }
            : undefined,
        },
        include: PRODUCT_RELATIONS,
      });
    });
  }

  async update(id: string, dto: UpdateProductDto) {
    await this.findOne(id);
    const { ingredients: _i, extraGroups: _eg, ...productData } = dto;

    return this.prisma.product.update({
      where: { id },
      data: productData,
      include: PRODUCT_RELATIONS,
    });
  }

  async remove(id: string) {
    await this.findOne(id);
    return this.prisma.product.update({
      where: { id },
      data: { available: false },
    });
  }
}
