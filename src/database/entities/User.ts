import { text } from "node:stream/consumers";
import {Entity, PrimaryGeneratedColumn, Column} from "typeorm";

@Entity ("users")
export default class User {
    @PrimaryGeneratedColumn()
    id!:number

    @Column({nullable: false})
    nome!:string;

    @Column({nullable: false, type: "text" } )
    mensagem!:string

    @Column({nullable: false})
    cargo!:string

    @Column({nullable: false})
    senha!:string

}