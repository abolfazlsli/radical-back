import { 
  IsNotEmpty, 
  IsString, 
  Length, 
  IsPhoneNumber, 
  IsNumber, 
  ValidateNested, 
  IsDateString, 
  IsIP 
} from "class-validator";
import { Type } from "class-transformer";
import { ApiProperty } from '@nestjs/swagger';

// ------------------- CreateAuthDto -------------------
export class CreateAuthDto {
  @ApiProperty({ example: '+989123456789', description: 'شماره تلفن کاربر' })
  @IsNotEmpty({ message: "شماره تلفن نباید خالی باشد" })
  @IsPhoneNumber('IR', { message: "شماره تلفن معتبر نیست" }) 
  phone: string;
}

// ------------------- DeviceInfoDto -------------------
export class DeviceInfoDto {
  @ApiProperty({ example: 'iPhone 12', description: 'نام دستگاه' })
  @IsString({ message: "نام دستگاه معتبر نیست" })
  @IsNotEmpty({ message: "نام دستگاه نباید خالی باشد" })
  deviceName: string;

  @ApiProperty({ example: '192.168.1.1', description: 'آدرس آی‌پی دستگاه' })
  @IsIP(undefined, { message: "آی‌پی معتبر نیست" })
  @IsNotEmpty({ message: "آی‌پی نباید خالی باشد" })
  ip: string;
}

export class LoginDto {
  @ApiProperty({ example: 1234, description: 'کد تایید' })
  @IsNotEmpty({message : "کد نباید خالی باشد"})
  code : number

  @ApiProperty({ example: '+989123456789', description: 'شماره تلفن' })
  @IsPhoneNumber("IR" , {message : "شماره معتبر نیست"})
  phone : string
}

// ------------------- CreateTokenDto -------------------
export class CreateTokenDto {
  @ApiProperty({ example: 'some-key-string', description: 'کلید توکن' })
  @IsString({ message: "کلید معتبر نیست" })
  @IsNotEmpty({ message: "کلید نباید خالی باشد" })
  key: string;

  @ApiProperty({ example: 1, description: 'شناسه کاربر' })
  @IsNumber({}, { message: "شناسه کاربر معتبر نیست" })
  @IsNotEmpty({ message: "شناسه کاربر نباید خالی باشد" })
  userId: number;

  @ApiProperty({ type: DeviceInfoDto, description: 'اطلاعات دستگاه' })
  @IsString({message : "اطلاعات دستگاه ثبت بشه "})
  deviceInfo: string;

  @ApiProperty({ example: '2025-08-06T12:00:00Z', description: 'تاریخ انقضای توکن' })
  @IsDateString({}, { message: "تاریخ انقضا معتبر نیست" })
  @IsNotEmpty({ message: "تاریخ انقضا نباید خالی باشد" })
  expireAt: string;
}

// ------------------- CreateVerifyCodeDto -------------------
export class CreateVerifyCodeDto {
  @ApiProperty({ example: '123456', description: 'کد تایید 4 تا 6 رقمی' })
  @IsString({ message: "کد معتبر نیست" })
  @Length(4, 6, { message: "کد باید بین 4 تا 6 رقم باشد" })
  code: string;

  @ApiProperty({ example: '+989123456789', description: 'شماره موبایل' })
  @IsNotEmpty({ message: "شماره موبایل نباید خالی باشد" })
  @IsPhoneNumber('IR', { message: "شماره موبایل معتبر نیست" }) 
  phone: string;
}
