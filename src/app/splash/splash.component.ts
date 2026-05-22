import { CommonModule } from '@angular/common';
import { Component, OnInit } from '@angular/core';
import { SplashScreen } from '@capacitor/splash-screen';

@Component({
  selector: 'app-splash',
  templateUrl: './splash.component.html',
  styleUrls: ['./splash.component.scss'],
  imports: [CommonModule]
})
export class SplashComponent  implements OnInit {
  
  mostrar = true;
  animarSalida = false;

  constructor() { }


  async ngOnInit() {
    // 1. Angular ya cargó y nuestro HTML ya está tapando la pantalla.
    // 2. Ocultamos el splash nativo de Capacitor (el estático)
    await SplashScreen.hide();

    // 3. Esperamos 1 segundo como pediste mostrando la pantalla estática (ya en Angular)
    setTimeout(() => {
      this.animarSalida = true; // Dispara la clase CSS con la animación

      // 4. Esperamos a que termine la animación (ej: 800ms) para destruir el componente
      setTimeout(() => {
        this.mostrar = false;
      }, 800);

    }, 1000);
  }

}
