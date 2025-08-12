import { Module } from "@nestjs/common";
import { CooperadosService } from "./cooperados.service";
import { CooperadosController } from "./cooperados.controller";
import { PrismaService } from "../prisma.service";

@Module({
  providers: [CooperadosService, PrismaService],
  controllers: [CooperadosController],
})
export class CooperadosModule {}
