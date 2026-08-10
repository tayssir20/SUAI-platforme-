import {
  IsEmail,
  IsNotEmpty,
  IsOptional,
} from "class-validator";


export class CreateApplicationDto {


  @IsNotEmpty()
  firstName!: string;



  @IsNotEmpty()
  lastName!: string;



  @IsEmail()
  email!: string;



  @IsOptional()
  phone?: string;



  @IsOptional()
  message?: string;



  @IsOptional()
  cv?: string;



  @IsNotEmpty()
  jobOfferId!: string;


}