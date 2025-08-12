import { Module } from "@nestjs/common";
import { AuthModule } from "./auth/auth.module";
import { UsersModule } from "./users/users.module";
import { CooperadosModule } from "./cooperados/cooperados.module";
import { PrismaService } from "./prisma.service";

@Module({
  imports: [AuthModule, UsersModule, CooperadosModule],
  providers: [PrismaService],
})
export class AppModule {}
