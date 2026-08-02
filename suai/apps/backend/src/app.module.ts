import { Module } from '@nestjs/common';
import { QuoteModule } from './quote/quote.module';
import { PrismaModule } from './prisma/prisma.module';


@Module({

imports:[
  PrismaModule,
  QuoteModule
]

})
export class AppModule {}