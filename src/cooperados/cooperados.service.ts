import { ConflictException, Injectable, NotFoundException } from '@nestjs/common';
import { PrismaService } from '../prisma.service';
import { CreateCooperadoDto } from './dto/create-cooperado.dto';

@Injectable()
export class CooperadosService {
  constructor(private prisma: PrismaService) {}

  async create(data: CreateCooperadoDto, createdById?: string) {
    const exists = await this.prisma.cooperado.findUnique({ where: { cpf: data.cpf } });
    if (exists) throw new ConflictException('CPF já cadastrado');
    return this.prisma.cooperado.create({
      data: {
        nomeCompleto: data.nomeCompleto,
        cpf: data.cpf,
        email: data.email,
        telefone: data.telefone,
        endereco: data.endereco,
        dataNascimento: data.dataNascimento ? new Date(data.dataNascimento) : undefined,
        status: data.status,
        createdById,
      },
    });
  }

  async findAll() {
    return this.prisma.cooperado.findMany();
  }

  async findOne(id: string) {
    const cooperado = await this.prisma.cooperado.findUnique({ where: { id } });
    if (!cooperado) throw new NotFoundException('Cooperado não encontrado');
    return cooperado;
  }
}
