import {
  Body,
  Controller,
  Get,
  Post,
  UploadedFile,
  UseInterceptors,
} from "@nestjs/common";

import {
  FileInterceptor,
} from "@nestjs/platform-express";

import {
  diskStorage,
} from "multer";

import {
  extname,
} from "path";

import {
  ApplicationsService,
} from "./applications.service";

import {
  CreateApplicationDto,
} from "./dto/create-application.dto";


@Controller("applications")
export class ApplicationsController {

  constructor(
    private service: ApplicationsService
  ) {}


  @Post()
  @UseInterceptors(
    FileInterceptor("cv", {
      storage: diskStorage({

        destination: "./uploads/cv",

        filename: (
          req,
          file,
          callback
        ) => {

          const uniqueName =
            `${Date.now()}-${Math.round(Math.random() * 1e9)}${extname(file.originalname)}`;

          callback(
            null,
            uniqueName
          );

        },

      }),

      fileFilter: (
        req,
        file,
        callback
      ) => {

        if (
          file.mimetype === "application/pdf"
        ) {

          callback(
            null,
            true
          );

        } else {

          callback(
            new Error(
              "Seuls les fichiers PDF sont autorisés."
            ),
            false
          );

        }

      },

      limits: {

        fileSize: 5 * 1024 * 1024,

      },

    })
  )
  async create(

    @Body()
    dto: CreateApplicationDto,

    @UploadedFile()
    file?: Express.Multer.File

  ) {

    return this.service.create(
      dto,
      file
    );

  }


  @Get()
  findAll() {

    return this.service.findAll();

  }

}