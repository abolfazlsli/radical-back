import { BadRequestException, Injectable, InternalServerErrorException, UnauthorizedException } from '@nestjs/common';
import { CreateAuthDto } from './dto/create-auth.dto';
import { UpdateAuthDto } from './dto/update-auth.dto';
import { InjectRepository } from '@nestjs/typeorm';
import { Token, VerifyCode } from './entities/auth.entity';
import { Repository } from 'typeorm';
import { User } from 'src/users/entities/user.entity';
import { generateRandomCode, generateRandomString } from './util/utils';
import { CreateUserDto } from 'src/users/dto/create-user.dto';
import { JwtService } from '@nestjs/jwt';

@Injectable()
export class AuthService {
  constructor (
    @InjectRepository(Token)
    private authReposetory : Repository<Token> ,
    @InjectRepository(User)
    private userReposetory : Repository<User> , 
    @InjectRepository(VerifyCode)
    private verifyReposetory : Repository<VerifyCode> , 
    private jwtService : JwtService
  ) {}
  async createCode (phone:string) {
    try{
        const userCheck = await this.userReposetory.findOne({where : {phone : phone}})
        const code = await this.verifyReposetory.create({code : Number(generateRandomCode()) , phone : phone})
        if(!userCheck){
          return {
            result : {
              nextStep : "register" ,
            }
          }
        }
        return {
          result : {
            nextStep : "login" ,
          }
        }
    }
    catch{
      throw new InternalServerErrorException("ارسال کد با خطا مواجه شد");
    }
  }
  async login (phone : string , code : number) {
    const user = await this.userReposetory.findOne({where : {phone : phone}})
    if (!user) { 
      throw new BadRequestException("کاربر وجود ندارد")
    }
    const vcode = await this.verifyReposetory.findOne({where : {phone : phone}})
    if(!vcode) {
      throw new BadRequestException("شماره کد ندارد")
    }
    if (vcode.code !== code){
      throw new BadRequestException("کد نا معتبر")
    }
    const token = this.authReposetory.create(
      {
        deviceInfo : "" ,
        expireAt : "" ,
        key : generateRandomString() ,
        userId : user.id
      }
    );
    const payload = token.key
    return {
      access_token : this.jwtService.signAsync(payload)
    }
  }
  async register (userInfo : CreateUserDto , code : number) {
      const userCheck = await this.userReposetory.findOne({where : {phone : userInfo.phone}})
      if(!userCheck){
          const vcode = await this.verifyReposetory.findOne({where : {phone : userInfo.phone}})
          if (vcode?.code !== code) {
              throw new BadRequestException("کد معتبر نیست") 
          }
          const user = this.userReposetory.create(userInfo)
          const token = this.authReposetory.create(
            {
              userId : user.id ,
              deviceInfo : "" ,
              expireAt : "" ,
              key : generateRandomString()
            }
          )
          this.userReposetory.save(user)
          this.authReposetory.save(token)
          const payload = token.key
          return {
            access_token : await this.jwtService.signAsync(payload)
          }
      }
      throw new BadRequestException("همین حالا ثبتنام کردی")
  }
}
