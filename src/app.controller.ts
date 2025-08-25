import { Controller, Get } from '@nestjs/common';
import { AppService } from './app.service';

@Controller()
export class AppController {
  constructor(private readonly appService: AppService) { }

  @Get()
  getHello(): string {
    return this.appService.getHello();
  }
  @Get("/api/contactos")
  funContactos() {
    //JSON
    return {
      nombre: "Empresa ABC",  //CLSve dos puntos valor
      telefono: "123456789",
      redes:[
        {nombre:"Facebook", url:"https://facebook.com/empresaabc"},
        {nombre:"Twitter", url:"https://twitter.com/empresaabc"},
        {nombre:"Instagram", url:"https://instagram.com/empresaabc"}

      ]
    }
  }
  @Get("/api/nosotros")
  funAcercaDeNosotros() {
    return {
      mision: "Nuestra Mision es....",
      vision: "Ser la empresa líder en nuestro sector a nivel nacional.",
      valores: [
        "Integridad",
        "Compromiso",
        "Innovación",
        "Responsabilidad social"
      ]
    }
  }
}
