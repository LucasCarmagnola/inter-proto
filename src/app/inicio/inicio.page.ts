import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { IonContent, IonHeader, IonTitle, IonToolbar, IonButton, IonButtons, IonMenuButton, IonIcon, IonList, IonCard, IonListHeader, IonLabel, IonItem } from '@ionic/angular/standalone';

// ... en los imports del @Component agregá IonButtons e IonMenuButton
import { TranslateModule, TranslateService } from '@ngx-translate/core'; // <-- Importar
import { RouterLink } from '@angular/router';
import { addIcons } from 'ionicons';
import { earthOutline, languageOutline, mapOutline } from 'ionicons/icons';

@Component({
  selector: 'app-inicio',
  templateUrl: './inicio.page.html',
  styleUrls: ['./inicio.page.scss'],
  standalone: true,
  imports: [IonContent, IonHeader, IonTitle, IonToolbar, IonButton, CommonModule, FormsModule, TranslateModule, RouterLink, IonButtons, IonMenuButton, IonIcon, IonList, IonCard, IonListHeader, IonLabel, IonItem] 
})
export class InicioPage {

  constructor(private translate: TranslateService) {
    addIcons({ earthOutline, languageOutline, mapOutline });
  }

  cambiarIdioma(idioma: string) {
    this.translate.use(idioma);
  }
}