import { Controller, Get, Post, Body, Patch, Param, Delete, UsePipes, ValidationPipe } from '@nestjs/common';
import { AuthService } from './auth.service';
import { CreateAuthDto, LoginDto } from './dto/create-auth.dto';
import { UpdateAuthDto } from './dto/update-auth.dto';
import { CreateUserDto } from 'src/users/dto/create-user.dto';

@Controller('auth')
export class AuthController {
  constructor(
    private readonly authService: AuthService 
  ) {}
  @Post("/login")
  @UsePipes(new ValidationPipe(
    {
      whitelist : true ,
      forbidNonWhitelisted: true
    }
  ))
  async login(@Body() createUser : LoginDto) {
    return await this.authService.login(createUser.phone , createUser.code)
  }
  @Post("/createCode")
  @UsePipes(new ValidationPipe(
    {
      whitelist : true ,
      forbidNonWhitelisted: true
    }
  ))
  async createcode (@Body() phone : CreateAuthDto) {
    return await this.authService.createCode(phone.phone)
  }
}

