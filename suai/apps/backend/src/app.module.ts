import { Module } from '@nestjs/common';
import { QuoteModule } from './quote/quote.module';
import { PrismaModule } from './prisma/prisma.module';
import {
ApplicationsModule
} from "./applications/applications.module";


@Module({

imports:[
  PrismaModule,
  QuoteModule,
  ApplicationsModule
]

})
export class AppModule {}

