import { IsNotEmpty, Length } from "class-validator";

export class CreateUserBody {
    @IsNotEmpty()
    @Length(5, 100)
    name!: string;

    @IsNotEmpty()
    @Length(5, 100)
    function!: string;
}