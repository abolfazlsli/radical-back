import { Column, Entity, PrimaryGeneratedColumn } from "typeorm";

@Entity("users")
export class User {
    @PrimaryGeneratedColumn()
    id : number
    @Column({nullable : false})
    name : string 
    @Column({nullable : false})
    lastname : string
    @Column({nullable : false})
    fullname : string
    @Column({nullable : false})
    phone : string
}
