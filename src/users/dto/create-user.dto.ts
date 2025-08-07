import { IsNotEmpty, IsPhoneNumber, IsString, Matches } from 'class-validator';

export class CreateUserDto {
  @IsString({ message: 'نام معتبر نیست' })
  @IsNotEmpty({ message: 'نام نباید خالی باشد' })
  name: string;

  @IsString({ message: 'نام خانوادگی معتبر نیست' })
  @IsNotEmpty({ message: 'نام خانوادگی نباید خالی باشد' })
  lastname: string;
  fullname : string
  @IsString({ message: 'شماره موبایل معتبر نیست' })
  @IsNotEmpty({ message: 'شماره موبایل نباید خالی باشد' })
  @IsPhoneNumber("IR", { message: 'شماره موبایل باید معتبر باشد (11 رقم و با +98 شروع شود)' })
  phone: string;
}
