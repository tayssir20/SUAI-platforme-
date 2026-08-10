import {
  Injectable,
} from "@nestjs/common";

import {
  PrismaService,
} from "../prisma/prisma.service";

import {
  CreateApplicationDto,
} from "./dto/create-application.dto";


@Injectable()
export class ApplicationsService {

  constructor(
    private prisma: PrismaService
  ) {}


  async create(

    data: CreateApplicationDto,

    file?: Express.Multer.File

  ) {

    return this.prisma.application.create({

      data: {

        firstName: data.firstName,

        lastName: data.lastName,

        email: data.email,

        phone: data.phone,

        message: data.message,

        jobOfferId: data.jobOfferId,

        cv: file
          ? `/uploads/cv/${file.filename}`
          : null,

      },

    });

  }


  async findAll() {

    return this.prisma.application.findMany({

      orderBy: {

        createdAt: "desc",

      },

    });

  }

}