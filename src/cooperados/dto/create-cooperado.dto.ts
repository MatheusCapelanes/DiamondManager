import { IsDateString, IsEmail, IsEnum, IsOptional, IsString, Length } from 'class-validator';
import { CooperadoStatus } from '@prisma/client';

export class CreateCooperadoDto {
  @IsString()
  nomeCompleto: string;

  @IsString()
  @Length(11, 11)
  cpf: string; // apenas números

  @IsOptional()
  @IsEmail()
  email?: string;

  @IsOptional()
  @IsString()
  telefone?: string;

  @IsOptional()
  @IsString()
  endereco?: string;

  @IsOptional()
  @IsDateString()
  dataNascimento?: string;

  @IsOptional()
  @IsEnum(CooperadoStatus)
  status?: CooperadoStatus;
}
