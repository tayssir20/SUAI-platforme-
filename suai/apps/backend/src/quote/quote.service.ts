import { Injectable } from "@nestjs/common";
import { PrismaService } from "../prisma/prisma.service";
import { CreateQuoteDto } from "./dto/create-quote.dto";


@Injectable()
export class QuoteService {

  constructor(
    private prisma: PrismaService
  ){}



  create(createQuoteDto: CreateQuoteDto){

    return this.prisma.quote.create({

      data:createQuoteDto

    });

  }


}