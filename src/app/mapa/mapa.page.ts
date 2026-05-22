import { Component, OnInit, OnDestroy } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { IonContent, IonHeader, IonTitle, IonToolbar, IonButtons, IonBackButton, IonCard, IonCardHeader, IonCardTitle, IonCardContent } from '@ionic/angular/standalone';
import { TranslateModule, TranslateService } from '@ngx-translate/core';
import { HttpClient } from '@angular/common/http';
import * as L from 'leaflet';

@Component({
  selector: 'app-mapa',
  templateUrl: './mapa.page.html',
  styleUrls: ['./mapa.page.scss'],
  standalone: true,
  imports: [IonContent, IonHeader, IonTitle, IonToolbar, IonButtons, IonBackButton, IonCard, IonCardHeader, IonCardTitle, IonCardContent, CommonModule, FormsModule, TranslateModule]
})
export class MapaPage {
  map!: L.Map;
  marker!: L.Marker;
  paisNombre: string = '';
  idiomaDetectado: string = '';

  constructor(
    private translate: TranslateService,
    private http: HttpClient
  ) {}

  // Usamos ionViewDidEnter en lugar de ngOnInit para asegurarnos de que el HTML ya se dibujó antes de cargar el mapa
  ionViewDidEnter() {
    this.iniciarMapa();
  }

  iniciarMapa() {
    // Inicializamos el mapa centrado en el medio del Atlántico
    this.map = L.map('mapId').setView([20, -10], 2);

    // Cargamos los "azulejos" (tiles) gratuitos de OpenStreetMap
    L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
      attribution: '© OpenStreetMap contributors'
    }).addTo(this.map);

    // Escuchamos el evento click/touch en el mapa
    this.map.on('click', (e: L.LeafletMouseEvent) => {
      const lat = e.latlng.lat;
      const lng = e.latlng.lng;
      
      this.colocarMarcador(lat, lng);
      this.obtenerPaisDesdeCoordenadas(lat, lng);
    });
  }

  colocarMarcador(lat: number, lng: number) {
    // Un pequeño hack para usar el ícono por defecto de Leaflet desde un CDN y evitar bugs de Angular
    const iconDefault = L.icon({
      iconUrl: 'https://unpkg.com/leaflet@1.7.1/dist/images/marker-icon.png',
      shadowUrl: 'https://unpkg.com/leaflet@1.7.1/dist/images/marker-shadow.png',
      iconAnchor: [12, 41],
    });

    if (this.marker) {
      this.marker.setLatLng([lat, lng]);
    } else {
      this.marker = L.marker([lat, lng], { icon: iconDefault }).addTo(this.map);
    }
  }

  obtenerPaisDesdeCoordenadas(lat: number, lng: number) {
    // Agregamos el parámetro &email= para identificarnos ante los servidores de Nominatim.
    // Esto levanta enormemente el límite de bloqueos.
    const url = `https://nominatim.openstreetmap.org/reverse?format=json&lat=${lat}&lon=${lng}&zoom=3&addressdetails=1&email=lucas.carmagnola.utn@gmail.com`;

    this.http.get<any>(url).subscribe({
      next: (res) => {
        // A veces Nominatim no encuentra el país si tocás muy adentro del mar
        if (res && res.address && res.address.country_code) {
          const countryCode = res.address.country_code.toLowerCase();
          this.paisNombre = res.address.country;
          this.asignarIdiomaSegunPais(countryCode);
        } else {
          this.paisNombre = 'Océano o zona no detectada';
          this.idiomaDetectado = '';
        }
      },
      error: (err) => {
        console.error('Error al obtener la ubicación:', err);
        if (err.status === 429) {
          this.paisNombre = 'Demasiadas peticiones. Esperá unos segundos.';
        }
      }
    });
  }

  asignarIdiomaSegunPais(countryCode: string) {
    // Diccionario simple: relacionamos el código del país con el idioma que nos pide el examen
    // Puedes ir agregando más códigos de países a estos arrays para cumplir la consigna de los 10 países de América y continentes
    const mapaIdiomas: { [key: string]: string[] } = {
      'es': ['es', 'ar', 'mx', 'cl', 'co', 'pe', 'uy', 've'], // España, Argentina, México, Chile, etc.
      'en': ['us', 'gb', 'au', 'ca', 'nz'],                   // USA, UK, Australia, etc.
      'de': ['de', 'at', 'ch'],                               // Alemania, Austria, Suiza
      'fr': ['fr', 'sn', 'ci', 'cm'],                         // Francia, Senegal, etc.
      'pt': ['pt', 'br', 'ao', 'mz'],                         // Portugal, Brasil, Angola, etc.
      'ru': ['ru', 'by', 'kz']                                // Rusia, Bielorrusia, Kazajistán
    };

    let idiomaElegido = 'es'; // Por defecto, Español como pide la consigna

    // Buscamos a qué idioma pertenece el código del país tocado
    for (const [idioma, paises] of Object.entries(mapaIdiomas)) {
      if (paises.includes(countryCode)) {
        idiomaElegido = idioma;
        break;
      }
    }

    this.idiomaDetectado = idiomaElegido;
    this.translate.use(idiomaElegido);
  }
}