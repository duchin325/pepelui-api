import {
  BadRequestException,
  ForbiddenException,
  Injectable,
  NotFoundException,
  OnModuleInit,
} from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';
import { CreateDailyMenuDto } from './dto/create-daily-menu.dto';
import { UpdateDailyMenuDto } from './dto/update-daily-menu.dto';

@Injectable()
export class DailyMenusService implements OnModuleInit {
  constructor(private readonly prisma: PrismaService) {}

  async onModuleInit() {
    await this.deactivateExpired();
  }

  // Returns [startOfToday, startOfTomorrow) for date range queries.
  // Uses UTC midnight so comparisons are consistent with @db.Date storage.
  private todayRange(): { gte: Date; lt: Date } {
    const start = new Date();
    start.setUTCHours(0, 0, 0, 0);
    const end = new Date(start);
    end.setUTCDate(end.getUTCDate() + 1);
    return { gte: start, lt: end };
  }

  findToday() {
    return this.prisma.dailyMenu.findMany({
      where: { active: true, date: this.todayRange() },
      orderBy: { createdAt: 'asc' },
    });
  }

  findAll() {
    return this.prisma.dailyMenu.findMany({
      orderBy: { date: 'desc' },
    });
  }

  create(dto: CreateDailyMenuDto) {
    const today = new Date();
    today.setUTCHours(0, 0, 0, 0);
    return this.prisma.dailyMenu.create({ data: { ...dto, date: today } });
  }

  async update(id: string, dto: UpdateDailyMenuDto) {
    const menu = await this.findOneOrThrow(id);
    const menuDate = new Date(menu.date);
    menuDate.setUTCHours(0, 0, 0, 0);
    const today = new Date();
    today.setUTCHours(0, 0, 0, 0);
    if (menuDate.getTime() !== today.getTime()) {
      throw new ForbiddenException('Only today\'s menus can be edited');
    }
    return this.prisma.dailyMenu.update({ where: { id }, data: dto });
  }

  async activate(id: string) {
    await this.findOneOrThrow(id);
    const activeToday = await this.prisma.dailyMenu.count({
      where: { active: true, date: this.todayRange() },
    });
    if (activeToday >= 2) {
      throw new BadRequestException('There are already 2 active menus today');
    }
    return this.prisma.dailyMenu.update({ where: { id }, data: { active: true } });
  }

  async deactivate(id: string) {
    await this.findOneOrThrow(id);
    return this.prisma.dailyMenu.update({ where: { id }, data: { active: false } });
  }

  async deactivateExpired() {
    const today = new Date();
    today.setUTCHours(0, 0, 0, 0);
    await this.prisma.dailyMenu.updateMany({
      where: { date: { lt: today }, active: true },
      data: { active: false },
    });
  }

  private async findOneOrThrow(id: string) {
    const menu = await this.prisma.dailyMenu.findUnique({ where: { id } });
    if (!menu) throw new NotFoundException(`DailyMenu ${id} not found`);
    return menu;
  }
}
