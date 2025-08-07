import { Module } from '@nestjs/common';
import { AuthService } from './auth.service';
import { AuthController } from './auth.controller';
import { Token, VerifyCode } from './entities/auth.entity';
import { TypeOrmModule } from '@nestjs/typeorm';
import { User } from 'src/users/entities/user.entity';
import { JwtModule } from '@nestjs/jwt';
import { jwtConstants } from './context';
import { UsersGuard } from './guard/auth.guard';

@Module({
  controllers: [AuthController],
  providers: [AuthService ,UsersGuard ],
  exports : [UsersGuard , JwtModule] ,
  imports : [TypeOrmModule.forFeature([Token , User , VerifyCode]) ,
    JwtModule.register({
      secret: jwtConstants.secret || 'defaultSecretKey',
      signOptions: { expiresIn: '36000000000000s' },  
    }),
] ,
})
export class AuthModule {}
