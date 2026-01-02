# Financial Control UI

This project was generated with Angular CLI, but the setup was done manually. It contains a basic structure for a financial control application with a collapsible sidebar menu.

## Installation

1.  Navigate to the `financial-control-ui` directory.
2.  Run `npm install` to install all the required dependencies from `package.json`.

**Note:** The `npm install` command could not be run in the environment where this project was generated. You must run it manually.

## Development server

Run `ng serve` for a dev server. Navigate to `http://localhost:4200/`. The application will automatically reload if you change any of the source files.

## Components

### Layout
The main layout is composed of two main components:

*   `app-layout`: The main container for the application view.
*   `app-header`: A fixed top bar with the company logo, user profile/logout actions.
*   `app-sidebar`: A collapsible sidebar menu that expands on mouse hover.

### Modules

*   `LayoutModule`: Contains all the layout-related components.
*   `AppModule`: The main application module.

## Styling

This project uses SCSS and Bootstrap 5. Bootstrap is included via `angular.json` and imported in `styles.scss`. The custom styles for the sidebar are located in `src/app/layout/sidebar/sidebar.component.scss`.
