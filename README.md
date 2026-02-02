# Gestión de Eventos

Aplicación Angular 21 para la gestión de eventos (deportivos, conciertos, etc.) con funcionalidades de listado, filtrado, ordenamiento y creación de nuevos eventos.

## Características Implementadas

### 1. Listar Eventos
- Visualización de eventos con imágenes en tarjetas Bootstrap
- Filtro titlecase aplicado a los títulos
- Precio mostrado con símbolo del euro
- Fecha formateada en formato dd/MM/yyyy
- Eventos de ejemplo precargados

### 2. Filtrar y Ordenar Eventos
- Pipe personalizado `event-filter` para filtrar eventos por título y descripción
- Barra de búsqueda con input bidireccional
- Enlaces para ordenar eventos por fecha o precio
- La búsqueda se limpia al ordenar

### 3. Crear Nuevo Evento
- Formulario para crear nuevos eventos
- Carga de imágenes con conversión a Base64
- Visualización en vivo de la imagen cargada
- Gestión de saltos de línea en descripciones
- Los eventos se añaden dinámicamente al listado

## Estructura del Proyecto

```
src/
├── app/
│   ├── components/
│   │   ├── events-show.component.ts        # Componente principal
│   │   ├── events-show.component.html      # Plantilla HTML
│   │   └── events-show.component.css       # Estilos
│   ├── models/
│   │   └── event.interface.ts              # Interfaz IEvent
│   ├── pipes/
│   │   └── event-filter.pipe.ts            # Pipe de filtrado personalizado
│   ├── app.ts
│   └── app.html
├── index.html                              # HTML principal (con Bootstrap CDN)
└── main.ts
public/
├── evento1.svg
└── evento2.svg
```

## Instalación

1. Clonar el repositorio:
```bash
git clone <URL-del-repositorio>
cd my-app
```

2. Instalar dependencias:
```bash
npm install
```

## Desarrollo

Para iniciar el servidor de desarrollo:

```bash
ng serve
```

O alternativamente:

```bash
npm start
```

Navega a `http://localhost:4200/` en tu navegador. La aplicación se recargará automáticamente cuando modifiques cualquier archivo fuente.

## Build

Para compilar el proyecto para producción:

```bash
ng build
```

Los archivos compilados se generarán en el directorio `dist/my-app`.

For a complete list of available schematics (such as `components`, `directives`, or `pipes`), run:

```bash
ng generate --help
```

## Building

To build the project run:

```bash
ng build
```

This will compile your project and store the build artifacts in the `dist/` directory. By default, the production build optimizes your application for performance and speed.

## Running unit tests

To execute unit tests with the [Vitest](https://vitest.dev/) test runner, use the following command:

```bash
ng test
```

## Running end-to-end tests

For end-to-end (e2e) testing, run:

```bash
ng e2e
```

Angular CLI does not come with an end-to-end testing framework by default. You can choose one that suits your needs.

## Additional Resources

For more information on using the Angular CLI, including detailed command references, visit the [Angular CLI Overview and Command Reference](https://angular.dev/tools/cli) page.
