# Ubicaciones Hodroks

Esta es mi aplicacion hecha con Ionic + Angular para guardar mi ubicacion.

La app obtiene mi latitud y longitud, guarda esos datos en Firebase y Supabase, y tambien genera un link para abrir mi ubicacion en Google Maps.

## Lo que hice

- Use Ionic con Angular.
- Pedi permiso para obtener la ubicacion.
- Mostre la latitud y longitud en pantalla.
- Guarde la ubicacion en Firebase Realtime Database.
- Guarde la ubicacion en Supabase.
- Genere un link de Google Maps sin usar API key.
- Genere un APK para instalarlo en Android.

## Capturas de pantalla

### Pantalla principal

Aqui va una captura de la pantalla principal.

![Pantalla principal](docs/captura-principal.png)

### Permiso de ubicacion

Aqui va una captura del permiso de ubicacion.

![Permiso de ubicacion](docs/captura-permiso.png)

### Datos guardados en Firebase

Aqui va una captura de Firebase.

![Firebase](docs/captura-firebase.png)

### Datos guardados en Supabase

Aqui va una captura de Supabase.

![Supabase](docs/captura-supabase.png)

### APK instalado en el celular

Aqui va una captura de la app instalada.

![APK instalado](docs/captura-apk.png)

## Firebase

En Firebase use Realtime Database.

Los datos se guardan en:

```text
ubicaciones
```

Cada registro guarda:

```text
latitud
longitud
link
fecha
```

## Supabase

En Supabase cree una tabla llamada:

```text
ubicaciones
```

La tabla tiene estas columnas:

```text
id
latitud
longitud
link
fecha
```

## Google Maps

No use API key de Google Maps.

El link se genera con este formato:

```text
https://www.google.com/maps?q=LATITUD,LONGITUD
```

## Como ejecutar el proyecto

Primero instalo las dependencias:

```bash
npm install
```

Luego ejecuto la app en el navegador:

```bash
ionic serve
```

## Como generar el APK

Primero compilo el proyecto:

```bash
npm run build
```

Despues sincronizo Android:

```bash
npx cap sync android
```

Luego genero el APK:

```bash
cd android
./gradlew assembleDebug
```

El APK tambien lo deje en esta carpeta:

```text
apk/UbicacionesHodroks.apk
```

## Nombre de la app

```text
Ubicaciones Hodroks
```

## Paquete Android

```text
com.hodroks.ubicaciones
```
