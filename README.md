# Skyward

Skyward is a full-stack booking MVP for civilian drone services. Customers can browse aerial photography, land and site surveys, and property inspections, then send a booking request with their contact details, preferred date, location, and project notes.

The current implementation covers the customer booking path end to end. It does not control drones or include customer accounts, provider/admin dashboards, payments, notifications, or media uploads.

## Architecture

```mermaid
flowchart LR
    Visitor[Customer in browser] --> UI[React + Vite]
    UI -->|GET /api/services<br/>POST /api/bookings<br/>GET /api/bookings/id| API[Spring Boot REST API]
    API --> ServiceController[Service and booking controllers]
    ServiceController --> Repositories[Spring Data MongoDB repositories]
    Repositories --> DB[(MongoDB<br/>skyward database)]
    Config[Root .env] -. VITE_API_BASE_URL .-> UI
    Config -. MONGODB_URI / PORT / APP_FRONTEND_ORIGIN .-> API
```

The React app loads service offerings from the API and submits booking requests as JSON. Spring validates each request, looks up the selected active service, snapshots its name into the booking, then stores the booking in MongoDB. The API returns a booking ID and initial `REQUESTED` status.

### Data model

```mermaid
erDiagram
    SERVICE ||--o{ BOOKING : "selected by"
    SERVICE {
        string id
        string title
        string category
        string description
        decimal priceFrom
        string duration
        string iconKey
        boolean featured
        boolean active
    }
    BOOKING {
        string id
        string serviceId
        string serviceName "snapshot at booking time"
        string clientName
        string email
        string location
        date scheduledDate
        string details
        string status
        datetime createdAt
    }
```

MongoDB stores these documents in `services` and `bookings` collections. When `services` is empty, the API seeds three sample offerings. New bookings start as `REQUESTED`; status-transition endpoints and staff workflows are not implemented yet.

### Booking request flow

```mermaid
sequenceDiagram
    actor Customer
    participant React
    participant API as Spring Boot API
    participant Mongo as MongoDB
    Customer->>React: Complete booking form
    React->>API: POST /api/bookings
    API->>API: Validate fields and scheduled date
    API->>Mongo: Find active service by ID
    Mongo-->>API: Service offering
    API->>Mongo: Save booking as REQUESTED
    Mongo-->>API: Saved booking with ID
    API-->>React: 201 Created + booking
    React-->>Customer: Show request confirmation
```

## Stack

- **Frontend:** React 18, Vite, Lucide icons, responsive CSS
- **Backend:** Java 17, Spring Boot 3.4, Spring Web, Bean Validation, Spring Data MongoDB
- **Database:** MongoDB

## Run locally

### Prerequisites

- Node.js 20+
- Java 17+
- MongoDB running locally, or a reachable MongoDB URI

### Configure environment

The root `.env` is shared by Vite and Spring Boot and is intentionally git-ignored. For a fresh checkout:

```powershell
Copy-Item .env.example .env
```

Default local settings:

```dotenv
MONGODB_URI=mongodb://localhost:27017/skyward
PORT=8080
APP_FRONTEND_ORIGIN=http://localhost:5173
VITE_API_BASE_URL=http://localhost:8080/api
```

`MONGODB_URI` selects the database, `PORT` sets the API port, `APP_FRONTEND_ORIGIN` sets the allowed browser origin, and `VITE_API_BASE_URL` sets the API base URL used by React. Only variables prefixed with `VITE_` are exposed to browser code; do not put credentials in `VITE_` variables. Keep real credentials in your local `.env`, never in `.env.example` or committed code.

### Start services

Start MongoDB first. In one PowerShell terminal, run the API from its directory so it can load the root `.env`:

```powershell
cd backend
.\mvnw.cmd spring-boot:run
```

The Maven Wrapper downloads Maven on first use. In a second terminal:

```powershell
cd frontend
npm install
npm run dev
```

Open [http://localhost:5173](http://localhost:5173). The API is available at [http://localhost:8080](http://localhost:8080).

If the API is unavailable, the UI labels itself as **Preview mode** and uses sample services. Preview bookings are saved only in that browser's local storage; they are not sent to MongoDB.

## API

All endpoints are under `/api`.

| Method | Path | Purpose |
| --- | --- | --- |
| `GET` | `/services` | List active service offerings |
| `POST` | `/bookings` | Create a booking request |
| `GET` | `/bookings/{id}` | Retrieve a booking by ID |

Example `POST /api/bookings` body:

```json
{
  "serviceId": "aerial-photography",
  "clientName": "Alex Morgan",
  "email": "alex@example.com",
  "location": "San Francisco, CA",
  "scheduledDate": "2027-01-15",
  "details": "Aerial photos for a property listing."
}
```

`serviceId`, `clientName`, `email`, `location`, and a present or future `scheduledDate` are required. `details` is optional. The API validates email format and field lengths; requests for missing or inactive services return `404`.

## Project layout

```text
.
├── backend/
│   ├── .mvn/wrapper/       # Maven Wrapper
│   └── src/main/java/     # Spring Boot API, Mongo documents and repositories
├── frontend/
│   └── src/               # React app and responsive styles
├── .env.example           # Safe local-development defaults
└── README.md
```

## Safety and privacy notes

This MVP handles booking details only. Do not collect or store sensitive operational details that are unnecessary to arrange a service. Providers should follow local aviation rules, respect privacy, and obtain any required permissions. The app does not plan or control flights.
