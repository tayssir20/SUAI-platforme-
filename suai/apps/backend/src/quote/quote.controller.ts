import { Body, Controller, Post } from "@nestjs/common";
import { QuoteService } from "./quote.service";
import { CreateQuoteDto } from "./dto/create-quote.dto";

@Controller("quote")
export class QuoteController {
  constructor(
    private readonly quoteService: QuoteService,
  ) {}

  @Post()
  create(@Body() createQuoteDto: CreateQuoteDto) {

    console.log("BODY :", createQuoteDto);

    return this.quoteService.create(createQuoteDto);
  }
}