import { Column, Entity, PrimaryGeneratedColumn } from "typeorm";
import { DeviceInfoDto } from "../dto/create-auth.dto";

export class Auth {}


@Entity("token")
export class Token {
    @PrimaryGeneratedColumn()
    id : number
    @Column({unique : true , nullable : false})
    key : string
    @Column({nullable : false , unique : false})
    userId : number
    @Column({unique : false , nullable : false})
    deviceInfo : string
    @Column({unique : false , nullable : false})
    expireAt : string
}



@Entity("verifyCode")
export class VerifyCode {
    @PrimaryGeneratedColumn()
    id : number
    @Column({unique : true , nullable : false})
    phone : string
    @Column({unique : false , nullable : false})
    code : number
}