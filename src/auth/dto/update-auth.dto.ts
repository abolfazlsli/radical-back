import { PartialType } from '@nestjs/swagger';
import { CreateAuthDto, CreateTokenDto } from './create-auth.dto';

export class UpdateAuthDto extends PartialType(CreateAuthDto) {}
export class UpdateTokenDto extends PartialType(CreateTokenDto) {}
