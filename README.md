# R2L — Recovery Readiness Lab

A MERN-based application for managing service recovery readiness, conducting recovery drills, evaluating recovery objectives, and identifying operational risks.

## 1. Overview

Modern applications depend on multiple services. When a service experiences an outage, teams need to understand how quickly it can be restored and how much data loss is acceptable.

Recovery Readiness Lab (R2L) provides a central workspace to:

- Register and manage application services.
- Define Recovery Time Objectives (RTO) and Recovery Point Objectives (RPO).
- Schedule and manage recovery drills.
- Record actual recovery measurements.
- Automatically evaluate recovery performance against defined objectives.
- View recovery statistics and operational insights.

**Project scope:** R2L supports manually recorded or simulated recovery drill outcomes. It does not perform live production monitoring or automatically execute failovers.

## 2. Key Features

### Service Registry

- Register services with owners and criticality levels.
- Define RTO and RPO targets.
- Edit service information and archive inactive services.
- View service-specific recovery readiness.

### Recovery Drill Management

- Schedule disaster recovery, backup recovery, and failover drills.
- Track drill lifecycle: Scheduled, In Progress, Completed, and Cancelled.
- Enforce valid status transitions.
- Retain historical drill records when a service is archived.

### Recovery Results and Evaluation

- Record actual RTO and RPO for completed drills.
- Automatically evaluate actual measurements against target objectives.
- Calculate signed deviations.
- Prevent duplicate results for the same drill.
- Preserve historical target snapshots when service objectives change.

### Dashboard

- Display service and drill statistics.
- Show recovery success rate.
- Present recent recovery activity.
- Provide service-level readiness information.

### Operational Insights

- Identify services without completed recovery drills.
- Highlight missed recovery objectives.
- Detect repeated recovery failures.
- Identify upcoming recovery drills.

Insights are generated using deterministic rule-based logic rather than a trained machine-learning model.

## 3. Technology Stack

| Layer | Technologies |
|---|---|
| Frontend | React.js, Vite, React Router |
| Backend | Node.js, Express.js |
| Database | MongoDB Atlas, Mongoose |
| Validation | Zod |
| API | REST APIs, JSON |
| Development assistance | Code0 and AI-assisted development |

## 4. Application Architecture

```mermaid
flowchart TD
    A[React Frontend] -->|HTTP Requests| B[Express REST API]
    B --> C[Routes and Middleware]
    C --> D[Controllers]
    D --> E[Business Logic and Evaluation]
    E --> F[Mongoose Models]
    F --> G[(MongoDB Atlas)]
    D --> H[Dashboard and Insights]
    H --> A
```

The frontend communicates with the backend through REST APIs. Express handles routing and validation, controllers manage application workflows, and Mongoose interacts with MongoDB Atlas.

## 5. Data Model

- **Services:** Stores service name, owner, criticality, RTO, RPO, and active status.
- **RecoveryDrills:** Stores the associated service, drill type, scheduled date, and lifecycle status.
- **RecoveryResults:** Stores actual recovery measurements, target snapshots, evaluation outcomes, and deviations.

Relationships:

- One service can have multiple recovery drills.
- A recovery drill can have one recovery result.
- Recovery results retain target snapshots to preserve historical evaluation accuracy.

## 6. Recovery Evaluation Logic

R2L evaluates recovery performance using the following rules:

**RTO evaluation**

`actualRTO <= targetRTO`

**RPO evaluation**

`actualRPO <= targetRPO`

**Overall result**

Both RTO and RPO must pass for the overall recovery result to pass.

Deviation is calculated as:

`Deviation = Actual Value - Target Value`

A positive deviation indicates that the recovery objective was exceeded. A negative deviation indicates performance better than the target.

Example:

| Measurement | Target | Actual | Deviation |
|---|---:|---:|---:|
| RTO | 30 min | 45 min | +15 min |
| RPO | 5 min | 8 min | +3 min |

In this example, both objectives fail.

## 7. API Endpoints

| Module | Method | Endpoint |
|---|---|---|
| Health | GET | `/api/health` |
| Services | GET | `/api/services` |
| Services | GET | `/api/services/:id` |
| Services | POST | `/api/services` |
| Services | PATCH | `/api/services/:id` |
| Services | DELETE | `/api/services/:id` |
| Drills | GET | `/api/drills` |
| Drills | GET | `/api/drills/:id` |
| Drills | POST | `/api/drills` |
| Drills | PATCH | `/api/drills/:id/status` |
| Results | GET | `/api/recovery-results` |
| Results | GET | `/api/recovery-results/:id` |
| Results | POST | `/api/recovery-results` |
| Dashboard | GET | `/api/dashboard/overview` |
| Dashboard | GET | `/api/dashboard/services/:id` |
| Insights | GET | `/api/insights` |

The backend uses structured responses and handles invalid input, missing records, duplicate results, and invalid drill transitions.

## 8. Running the Project Locally

### Prerequisites

- Node.js and npm
- MongoDB Atlas account
- Git

### Clone the repository

```bash
git clone https://github.com/surabhikulkarni25/R2L.git
cd R2L
```

### Backend setup

```bash
cd backend
npm install
```

Create a `.env` file inside the backend directory:

```env
PORT=5000
MONGO_URI=your_mongodb_connection_string
```

Start the backend:

```bash
node server.js
```

### Frontend setup

Open another terminal:

```bash
cd frontend
npm install
npm run dev
```

Open the local Vite URL shown in the terminal, usually:

`http://localhost:5173`

The frontend uses the Vite development proxy to communicate with the backend.

## 9. Testing and Verification

The application was manually tested through API requests and frontend workflows.

Verification included:

- Service creation, retrieval, updates, validation, and archiving.
- Recovery drill creation and retrieval.
- Valid and invalid drill lifecycle transitions.
- Recovery result creation and duplicate prevention.
- Rejection of results for incomplete or cancelled drills.
- Preservation of historical RTO/RPO snapshots.
- Dashboard statistics and service readiness consistency.
- Operational insight generation and display.
- Frontend production build.

The production build was verified successfully using:

```bash
npm run build --prefix frontend
```

## 10. AI-Assisted Development and Code0 Usage

Code0 and AI-assisted development tools were used during selected implementation activities, including:

- Planning and implementing service validation and REST API workflows.
- Developing recovery drill validation and lifecycle management.
- Implementing recovery result evaluation and backend safeguards.
- Building dashboard, insights, and frontend modules.

Generated changes were reviewed and tested through API requests and frontend workflows. Application behaviour and evaluation rules were independently verified against expected outcomes.

The operational insights module uses explicit JavaScript rules; it does not claim to use a trained AI model.

## 11. Current Limitations and Future Scope

- Live production monitoring and automatic failure detection.
- Integration with external monitoring and incident-management platforms.
- User authentication and role-based access control.
- Automated recovery execution and failover integration.
- Extended audit history and reporting.

## 12. Conclusion

Recovery Readiness Lab brings service management, recovery drill planning, objective evaluation, and operational insights into one application.

It provides a structured way for engineering teams to assess recovery readiness and identify areas requiring improvement.
