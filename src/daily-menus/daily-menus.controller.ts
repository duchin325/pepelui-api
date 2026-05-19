import { Body, Controller, Get, Param, Patch, Post, UseGuards } from '@nestjs/common';
import { JwtAuthGuard } from '../auth/jwt-auth.guard';
import { DailyMenusService } from './daily-menus.service';
import { CreateDailyMenuDto } from './dto/create-daily-menu.dto';
import { UpdateDailyMenuDto } from './dto/update-daily-menu.dto';

@Controller('daily-menus')
export class DailyMenusController {
  constructor(private readonly dailyMenusService: DailyMenusService) {}

  // Public — returns today's active menus for the storefront
  @Get()
  findToday() {
    return this.dailyMenusService.findToday();
  }

  @UseGuards(JwtAuthGuard)
  @Get('all')
  findAll() {
    return this.dailyMenusService.findAll();
  }

  @UseGuards(JwtAuthGuard)
  @Post()
  create(@Body() dto: CreateDailyMenuDto) {
    return this.dailyMenusService.create(dto);
  }

  @UseGuards(JwtAuthGuard)
  @Patch(':id')
  update(@Param('id') id: string, @Body() dto: UpdateDailyMenuDto) {
    return this.dailyMenusService.update(id, dto);
  }

  @UseGuards(JwtAuthGuard)
  @Patch(':id/activate')
  activate(@Param('id') id: string) {
    return this.dailyMenusService.activate(id);
  }

  @UseGuards(JwtAuthGuard)
  @Patch(':id/deactivate')
  deactivate(@Param('id') id: string) {
    return this.dailyMenusService.deactivate(id);
  }
}
