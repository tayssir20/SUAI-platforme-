import { ValidationPipe } from "@nestjs/common";
import { NestFactory } from "@nestjs/core";
import { AppModule } from "./app.module";
import { join } from "path";
import * as express from "express";

async function bootstrap() {
  const app = await NestFactory.create(AppModule);

  // CORS
  app.enableCors({
    origin: "http://localhost:3000",
    credentials: true,
  });

  // Validation
  app.useGlobalPipes(
    new ValidationPipe({
      whitelist: true,
      transform: true,
    }),
  );

  // Dossier des CV
  app.use(
    "/uploads",
    express.static(join(process.cwd(), "uploads")),
  );

  await app.listen(4000);

  console.log("Backend lancé sur http://localhost:4000");
}

bootstrap();