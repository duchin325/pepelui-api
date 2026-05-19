import { Module } from '@nestjs/common';
import { PrismaModule } from '../prisma/prisma.module';
import { DailyMenusController } from './daily-menus.controller';
import { DailyMenusService } from './daily-menus.service';

@Module({
  imports: [PrismaModule],
  controllers: [DailyMenusController],
  providers: [DailyMenusService],
})
export class DailyMenusModule {}
