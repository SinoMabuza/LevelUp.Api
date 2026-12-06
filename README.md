A full-stack graduate management application built with **ASP.NET Core Web API** and **React**. The project provides a web interface for creating, viewing, updating, and deleting graduate records.

## Tech Stack

### Backend
- C# and ASP.NET Core Web API (.NET 10)
- Entity Framework Core
- SQL Server, EF Core In-Memory, or JSON file storage
- Swagger / OpenAPI
- Clean Architecture with a generic repository pattern

### Frontend
- React 19
- JavaScript
- Vite
- React Router 7
- Tailwind CSS 4

## Features

- View all graduates
- View an individual graduate
- Add a graduate
- Update graduate details
- Delete graduates (implemented as a soft delete in the application service)
- Responsive frontend pages
- Configurable data storage provider
- API documentation through Swagger UI during development

## Project Structure

```text
LevelUp/
├── levelup-api/
│   ├── levelup-api.slnx
│   └── src/
│       ├── LevelUp.Api/             # HTTP endpoints, controllers and app configuration
│       ├── LevelUp.Application/     # Graduate use cases and repository interfaces
│       ├── LevelUp.Domain/          # Core entities and domain contracts
│       └── LevelUp.Infrastructure/  # EF Core, database configuration and repositories
│
├── levelup-app/                     # React frontend
│   ├── public/
│   └── src/
│       ├── components/
│       ├── hooks/
│       ├── pages/
│       ├── routes/
│       ├── services/
│       ├── styles/
│       └── utils/
│
└── levelup-designs/                 # Desktop/mobile UI designs and brand guide
```

The backend follows a Clean Architecture-inspired structure. The API layer calls application services; application services depend on repository interfaces; and the Infrastructure layer provides the data-access implementations.

## Prerequisites

Install the following before running the project:

- [.NET 10 SDK](https://dotnet.microsoft.com/download)
- [Node.js](https://nodejs.org/) (includes npm)
- A code editor such as [Visual Studio Code](https://code.visualstudio.com/)

For SQL Server storage, you will also need a compatible SQL Server instance. The default connection string uses SQL Server LocalDB.

## Getting Started

### 1. Clone the repository

```bash
git clone <your-repository-url>
cd LevelUp
```

### 2. Start the backend API

Open a terminal in the repository root and run:

```bash
dotnet restore ./levelup-api/levelup-api.slnx
dotnet run --project ./levelup-api/src/LevelUp.Api --launch-profile http
```

The API is configured to run at:

- API base URL: `http://localhost:5045`
- Swagger UI: `http://localhost:5045/swagger`
- OpenAPI document: `http://localhost:5045/openapi/v1.json`

Keep this terminal running while using the frontend.

### 3. Start the React frontend

Open a second terminal and run:

```bash
cd levelup-app
npm install
npm run dev
```

Open the Vite development URL:

```text
http://localhost:5173
```

The frontend's Vite configuration proxies `/api` requests to the backend at `http://localhost:5045`.

## API Endpoints

The API uses the `/api/graduates` route.

| Method | Endpoint | Description |
|---|---|---|
| `GET` | `/api/graduates` | Retrieve all active graduates |
| `GET` | `/api/graduates/{id}` | Retrieve a graduate by ID |
| `POST` | `/api/graduates` | Create a graduate |
| `PUT` | `/api/graduates/{id}` | Update a graduate |
| `DELETE` | `/api/graduates/{id}` | Delete a graduate (soft delete) |

Graduate records include first name, last name, email address, phone number, and date of birth. The application also tracks creation and edit timestamps.

## Database Configuration

The backend reads its database configuration from:

```text
levelup-api/src/LevelUp.Api/appsettings.json
```

Set `Database:Provider` to one of the supported values:

| Provider | Description |
|---|---|
| `SqlServer` | Stores data in Microsoft SQL Server using Entity Framework Core |
| `InMemory` | Uses an EF Core in-memory database; data is not retained after the API process stops |
| `JsonFile` | Stores entities in JSON files under the configured `Database:JsonDataDirectory` |

The checked-in configuration currently selects `SqlServer` and uses a LocalDB connection string. Make sure the configured SQL Server instance is available before starting the API.

You can override the provider for a session in PowerShell, for example:

```powershell
$env:Database__Provider = "InMemory"
dotnet run --project ./levelup-api/src/LevelUp.Api --launch-profile http
```

For SQL Server schema changes, create and apply Entity Framework Core migrations. The project includes an initial migration, and pending migrations are applied during API startup.

## Frontend Scripts

Run these commands from the `levelup-app` directory:

| Command | Description |
|---|---|
| `npm run dev` | Start the Vite development server |
| `npm run build` | Build the frontend for production |
| `npm run preview` | Preview the production build |
| `npm run lint` | Run ESLint |

## Design References

The `levelup-designs/` directory contains the project's brand guide and desktop/mobile page designs. The frontend's shared theme, fonts, and styling are maintained in `levelup-app/src/styles/`.

## Current Scope

This repository contains the graduate-management frontend and API. Authentication, authorization policies, automated test coverage, and production deployment configuration are not documented as implemented features in this README.

## License

No license has been specified for this project yet.
"""
