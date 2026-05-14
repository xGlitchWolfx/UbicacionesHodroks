import { Component } from '@angular/core';
import {
  IonButton,
  IonCard,
  IonCardContent,
  IonCardHeader,
  IonCardTitle,
  IonContent,
  IonHeader,
  IonTitle,
  IonToolbar
} from '@ionic/angular/standalone';
import { NgIf } from '@angular/common';
import { Browser } from '@capacitor/browser';
import { Capacitor } from '@capacitor/core';
import { Geolocation } from '@capacitor/geolocation';
import { initializeApp } from 'firebase/app';
import { getDatabase, push, ref, set } from 'firebase/database';
import { createClient } from '@supabase/supabase-js';
import { environment } from '../../environments/environment';

const appFirebase = initializeApp(environment.firebaseConfig);
const database = getDatabase(appFirebase);
const supabase = createClient(environment.supabaseUrl, environment.supabaseKey);

@Component({
  selector: 'app-home',
  templateUrl: 'home.page.html',
  styleUrls: ['home.page.scss'],
  imports: [
    NgIf,
    IonHeader,
    IonToolbar,
    IonTitle,
    IonContent,
    IonCard,
    IonCardHeader,
    IonCardTitle,
    IonCardContent,
    IonButton
  ],
})
export class HomePage {
  latitud: number | null = null;
  longitud: number | null = null;
  mensaje = 'Presiona el boton para obtener tu ubicacion.';
  linkGoogleMaps = '';

  async obtenerUbicacion() {
    try {
      let latitud = 0;
      let longitud = 0;

      if (Capacitor.isNativePlatform()) {
        await Geolocation.requestPermissions();

        const posicion = await Geolocation.getCurrentPosition({
          enableHighAccuracy: true
        });

        latitud = posicion.coords.latitude;
        longitud = posicion.coords.longitude;
      } else {
        const posicion = await this.obtenerUbicacionWeb();

        latitud = posicion.coords.latitude;
        longitud = posicion.coords.longitude;
      }

      this.latitud = latitud;
      this.longitud = longitud;
      this.linkGoogleMaps = `https://www.google.com/maps?q=${this.latitud},${this.longitud}`;
      this.mensaje = 'Ubicacion obtenida correctamente.';
    } catch (error) {
      this.mensaje = 'No se pudo obtener la ubicacion. Revisa el permiso del navegador.';
      console.log(error);
    }
  }

  obtenerUbicacionWeb(): Promise<GeolocationPosition> {
    return new Promise((resolve, reject) => {
      if (!navigator.geolocation) {
        reject('El navegador no soporta geolocalizacion.');
        return;
      }

      navigator.geolocation.getCurrentPosition(resolve, reject, {
        enableHighAccuracy: true,
        timeout: 10000
      });
    });
  }

  async guardarUbicacion() {
    if (this.latitud === null || this.longitud === null) {
      this.mensaje = 'Primero obtiene la ubicacion.';
      return;
    }

    const datos = {
      latitud: this.latitud,
      longitud: this.longitud,
      link: this.linkGoogleMaps,
      fecha: new Date().toISOString()
    };

    try {
      const nuevaUbicacion = push(ref(database, 'ubicaciones'));
      await set(nuevaUbicacion, datos);

      const resultado = await supabase.from('ubicaciones').insert([datos]);

      if (resultado.error) {
        this.mensaje = 'Se guardo en Firebase, pero fallo Supabase.';
        console.log(resultado.error);
        return;
      }

      this.mensaje = 'Ubicacion guardada en Firebase y Supabase.';
    } catch (error) {
      this.mensaje = 'Error guardando la ubicacion.';
      console.log(error);
    }
  }

  async abrirGoogleMaps() {
    if (!this.linkGoogleMaps) {
      this.mensaje = 'Primero obtiene la ubicacion.';
      return;
    }

    await Browser.open({ url: this.linkGoogleMaps });
  }
}
