import { Component } from '@angular/core';
import { 
  IonApp, IonRouterOutlet, IonMenu, IonHeader, IonToolbar, 
  IonTitle, IonContent, IonList, IonItem, IonMenuToggle 
} from '@ionic/angular/standalone';
import { TranslateService, TranslateModule } from '@ngx-translate/core';
import { SplashComponent } from './splash/splash.component';
@Component({
  selector: 'app-root',
  templateUrl: 'app.component.html',
  standalone: true,
  imports: [
    IonApp, IonRouterOutlet, IonMenu, IonHeader, IonToolbar, 
    IonTitle, IonContent, IonList, IonItem, IonMenuToggle, 
    TranslateModule, SplashComponent
  ],
})
export class AppComponent {
  
  // Inyectamos el servicio de traducción en el constructor
  constructor(private translate: TranslateService) {
    this.inicializarIdiomas();
  }

  inicializarIdiomas() {
    // 1. Registramos los idiomas de la consigna
    this.translate.addLangs(['es', 'en', 'pt', 'de', 'fr', 'ru']);
    
    // 2. Establecemos Español como idioma de respaldo por si falla algo
    this.translate.setDefaultLang('es');
    
    // 3. Forzamos a que arranque en Español
    this.translate.use('es');
  }
}