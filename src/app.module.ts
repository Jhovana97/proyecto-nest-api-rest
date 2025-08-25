import { Module } from '@nestjs/common';
import { AppController } from './app.controller';
import { AppService } from './app.service';
import { CategoriaModule } from './categoria/categoria.module';
import { ProductoModule } from './producto/producto.module';
import { UsersModule } from './users/users.module';

@Module({
  imports: [CategoriaModule, ProductoModule, UsersModule],
  controllers: [AppController],
  providers: [AppService],
})
export class AppModule {}
