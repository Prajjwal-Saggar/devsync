<!-- BANNER -->
<div align="center">

![DevSync Banner](https://github.com/user-attachments/assets/5b23e92d-6862-4cd1-bd46-b8c2ce1af227)

<br />

# ◈ DevSync

### Developer Productivity Platform

*Sync your team. Ship faster.*

<br />

[![Spring Boot](https://img.shields.io/badge/Spring%20Boot-3.2-6DB33F?style=for-the-badge&logo=springboot&logoColor=white)](https://spring.io/projects/spring-boot)
[![Next.js](https://img.shields.io/badge/Next.js-14-000000?style=for-the-badge&logo=nextdotjs&logoColor=white)](https://nextjs.org)
[![TypeScript](https://img.shields.io/badge/TypeScript-5.0-3178C6?style=for-the-badge&logo=typescript&logoColor=white)](https://www.typescriptlang.org)
[![PostgreSQL](https://img.shields.io/badge/PostgreSQL-17-4169E1?style=for-the-badge&logo=postgresql&logoColor=white)](https://www.postgresql.org)
[![Docker](https://img.shields.io/badge/Docker-Compose-2496ED?style=for-the-badge&logo=docker&logoColor=white)](https://www.docker.com)
[![JWT](https://img.shields.io/badge/JWT-Auth-000000?style=for-the-badge&logo=jsonwebtokens&logoColor=white)](https://jwt.io)
[![Tailwind](https://img.shields.io/badge/Tailwind-CSS-06B6D4?style=for-the-badge&logo=tailwindcss&logoColor=white)](https://tailwindcss.com)

<br />

[Live Demo](#) &nbsp;·&nbsp; [Report Bug](../../issues) &nbsp;·&nbsp; [Request Feature](../../issues)

</div>

---

<br />

## ◈ Screenshots

<!-- ═══════════════════════════════════════════════════════════════ -->
<!--              ADD YOUR APP SCREENSHOTS BELOW                   -->
<!--                                                               -->
<!--   | Dashboard | Standup Feed | Analytics |                    -->
<!--   |-----------|--------------|-----------|                    -->
<!--   | ![dash](./assets/screenshots/dashboard.png) | ![feed](./assets/screenshots/feed.png) | ![analytics](./assets/screenshots/analytics.png) | -->
<!--                                                               -->
<!--   Tip: Use 1280x800px screenshots for best results            -->
<!-- ═══════════════════════════════════════════════════════════════ -->

<br />

---

<br />

## ◈ What is DevSync?

**DevSync** is a microservices-based developer productivity platform built for engineering teams. It solves a problem every software team faces — standups scattered across Slack threads, team leads with no visibility into blockers, and sprint retrospectives where nobody remembers what happened.

DevSync centralises daily standups, surfaces blocker trends, auto-generates sprint summaries, and visualises contribution heatmaps — all in one clean, fast web application.

<br />

> **The real problem it solves:**
> A team lead managing 5 developers spends ~2 hours every Friday manually reading standup messages to write a sprint summary. Two developers have been blocked on the same issue for 3 days, but nobody connected the dots. DevSync automates the summary, surfaces the blockers, and gives the lead a heatmap of team consistency — in one dashboard.

<br />

---

<br />

## ◈ Architecture

DevSync is built on a **microservices architecture** — 4 independent Spring Boot services, each owning its own database schema.

```
┌─────────────────────────────────────────────────────────────┐
│                        React Frontend                        │
│                    Next.js 14 + Tailwind                     │
└────────┬────────────────┬────────────────┬───────────────────┘
         │                │                │
         ▼                ▼                ▼
┌──────────────┐ ┌──────────────┐ ┌──────────────────────┐
│ auth-service │ │standup-service│ │  analytics-service   │
│   port 8081  │ │  port 8082   │ │      port 8083       │
│              │ │              │ │                      │
│ • Register   │ │ • Post       │ │ • Heatmap report     │
│ • Login      │ │   standup    │ │ • Sprint summary     │
│ • JWT issue  │ │ • Team feed  │ │ • Blocker frequency  │
│ • BCrypt     │ │ • History    │ │ • Strategy pattern   │
└──────┬───────┘ └──────┬───────┘ └──────────┬───────────┘
       │                │                     │
       ▼                ▼                     │
┌──────────┐    ┌──────────────┐              │
│ auth_db  │    │ standup_db   │◄─────────────┘
│ port 5432│    │  port 5433   │   (analytics reads via REST)
└──────────┘    └──────────────┘

         JWT token flows across all services
         Each service validates independently
```

<br />

### Service Responsibilities

| Service | Port | Database | Purpose |
|---------|------|----------|---------|
| `auth-service` | `8081` | `auth_db:5432` | User registration, login, JWT token issuance, BCrypt password hashing |
| `standup-service` | `8082` | `standup_db:5433` | Daily standup CRUD, team feed, role-based access control |
| `analytics-service` | `8083` | `analytics_db:5434` | Heatmap, sprint summary, blocker reports via Strategy pattern |
| `notification-service` | `8084` | `notification_db:5435` | Scheduled email reminders *(planned)* |

<br />

---

<br />

## ◈ Tech Stack

### Backend
| Technology | Version | Purpose |
|------------|---------|---------|
| Spring Boot | 3.2 | Microservice framework |
| Spring Security | 6.x | Auth filter chain, BCrypt |
| Spring Data JPA | 3.2 | ORM, repository layer |
| jjwt | 0.11.5 | JWT token generation & validation |
| PostgreSQL | 17 | Relational database |
| Lombok | Latest | Boilerplate elimination |
| Docker Compose | 3.8 | Local DB orchestration |

### Frontend
| Technology | Version | Purpose |
|------------|---------|---------|
| Next.js | 14 | React framework, App Router |
| TypeScript | 5.0 | Type safety |
| Tailwind CSS | 3.x | Utility-first styling |
| Recharts | Latest | Heatmap & analytics charts |
| TanStack Query | 5.x | Data fetching & caching |
| Framer Motion | Latest | Animations |
| Axios | Latest | HTTP client with interceptors |
| react-hot-toast | Latest | Toast notifications |

<br />

---

<br />

## ◈ Key Features

```
🔐  JWT Authentication       Stateless auth with role-based access control
                             DEVELOPER · TEAM_LEAD · ADMIN

📝  Daily Standups           Structured format — what I did / doing / blockers
                             One post per day enforced at service level

👥  Team Feed                Team leads see entire team's standups
                             Missing members highlighted, date filtering

📊  Contribution Heatmap     GitHub-style grid showing posting consistency
                             Per-member consistency score calculated

📋  Sprint Summaries         Auto-generated weekly reports
                             Key activities + unresolved blockers

⚠️  Blocker Analytics        Frequency charts per team member
                             Most blocked member surfaced automatically

🔒  Role-Based Access        3-tier permission model
                             Enforced at controller layer via JWT claims
```

<br />

---

<br />

## ◈ OOP Design Patterns

DevSync is designed to demonstrate real-world object-oriented design:

### Strategy Pattern — Report Generation
```java
// Adding a new report type = one new class, zero changes to existing code
public interface ReportGenerator {
    Object generate(List<StandupResponse> standups, ReportRequest request);
    String getReportType();
}

@Component public class WeeklySummaryReport    implements ReportGenerator { }
@Component public class HeatmapReport          implements ReportGenerator { }
@Component public class BlockerFrequencyReport implements ReportGenerator { }

// Runtime lookup — O(1), Open/Closed Principle
generators.get("HEATMAP").generate(standups, request);
```

### Inheritance — User Hierarchy
```java
@Entity
@Inheritance(strategy = InheritanceType.JOINED)
public abstract class AppUser { }   // id, email, password, role

@Entity public class Developer extends AppUser { }  // techStack, githubHandle
@Entity public class TeamLead  extends AppUser { }  // teamName
```

### Dependency Inversion — PasswordEncoder
```java
// Service depends on abstraction, not BCrypt directly
private final PasswordEncoder passwordEncoder;  // → BCryptPasswordEncoder injected
```

<br />

---

<br />

## ◈ Getting Started

### Prerequisites

Make sure you have these installed:

```bash
java -version    # JDK 21+
docker --version # Docker Desktop
node -v          # Node.js 20+
git --version    # Git
```

### 1. Clone the repository

```bash
git clone https://github.com/YOUR_USERNAME/devsync.git
cd devsync
```

### 2. Start all databases with Docker

```bash
docker compose up -d

# Verify all 4 containers are running
docker compose ps
```

This starts 4 PostgreSQL instances:

```
devsync-auth-db          → localhost:5432
devsync-standup-db       → localhost:5433
devsync-analytics-db     → localhost:5434
devsync-notification-db  → localhost:5435
```

### 3. Run each Spring Boot service

Open each service in IntelliJ and hit Run, or use terminal:

```bash
# Terminal 1
cd auth-service && mvn spring-boot:run

# Terminal 2
cd standup-service && mvn spring-boot:run

# Terminal 3
cd analytics-service && mvn spring-boot:run
```

Services start on ports `8081`, `8082`, `8083`.

### 4. Verify services are up

```bash
curl http://localhost:8081/api/auth/health
curl http://localhost:8082/api/standup/health
curl http://localhost:8083/api/analytics/health
```

All should return `{ "status": "UP" }`.

### 5. Run the frontend

```bash
cd frontend
npm install
npm run dev
```

Frontend starts at `http://localhost:5173`

<br />

---

<br />

## ◈ Environment Variables

Each Spring Boot service uses `application.properties`.
For the frontend, create `frontend/.env.local`:

```env
NEXT_PUBLIC_AUTH_URL=http://localhost:8081
NEXT_PUBLIC_STANDUP_URL=http://localhost:8082
NEXT_PUBLIC_ANALYTICS_URL=http://localhost:8083
```

> ⚠️ **Never commit production secrets.** The `dev123` password in
> `docker-compose.yml` is for local development only. Use environment
> variables for production credentials on Railway/Neon.

<br />

---

<br />

## ◈ API Reference

### Auth Service `localhost:8081`

```http
POST   /api/auth/register    Register a new user
POST   /api/auth/login       Login and receive JWT token
GET    /api/auth/health      Health check
```

### Standup Service `localhost:8082`
> All endpoints require `Authorization: Bearer {token}`

```http
POST   /api/standup                           Post today's standup
GET    /api/standup/my                        Get my standup history
GET    /api/standup/today                     Get today's standup
GET    /api/standup/team/{name}?date=         Team feed (TEAM_LEAD+)
GET    /api/standup/team/{name}/blockers      Team blockers (TEAM_LEAD+)
GET    /api/standup/team/{name}/range?from=&to= Date range (TEAM_LEAD+)
GET    /api/standup/health                    Health check
```

### Analytics Service `localhost:8083`
> Requires `Authorization: Bearer {token}` — TEAM_LEAD + ADMIN only

```http
POST   /api/analytics/report/WEEKLY_SUMMARY    Sprint summary report
POST   /api/analytics/report/HEATMAP           Contribution heatmap
POST   /api/analytics/report/BLOCKER_FREQUENCY Blocker frequency report
POST   /api/analytics/blockers                 Blocker shortcut endpoint
GET    /api/analytics/health                   Health check
```

<br />

---

<br />

## ◈ Project Structure

```
devsync/
│
├── auth-service/                   # JWT auth, user management
│   └── src/main/java/com/devsync/auth/
│       ├── model/                  # AppUser entity, Role enum
│       ├── dto/                    # RegisterRequest, LoginRequest, AuthResponse
│       ├── repository/             # UserRepository
│       ├── service/                # UserService (BCrypt, JWT)
│       ├── controller/             # AuthController
│       ├── config/                 # SecurityConfig, WebConfig, GlobalExceptionHandler
│       └── util/                   # JwtUtil
│
├── standup-service/                # Core domain — standup CRUD
│   └── src/main/java/com/devsync/standup/
│       ├── model/                  # Standup entity, StandupStatus enum
│       ├── dto/                    # CreateStandupRequest, StandupResponse, TeamStandupResponse
│       ├── repository/             # StandupRepository (custom JPA queries)
│       ├── service/                # StandupService
│       ├── controller/             # StandupController
│       └── config/                 # JwtFilter, WebConfig, GlobalExceptionHandler
│
├── analytics-service/              # Report generation, Strategy pattern
│   └── src/main/java/com/devsync/analytics/
│       ├── dto/                    # HeatmapResponse, SprintSummary, BlockerReport
│       ├── report/                 # ReportGenerator interface + 3 implementations
│       ├── service/                # AnalyticsService (strategy map)
│       ├── client/                 # StandupClient (inter-service HTTP)
│       ├── controller/             # AnalyticsController
│       └── config/                 # JwtFilter, WebConfig, AppConfig
│
├── frontend/                       # Next.js 14 + Tailwind
│   └── src/
│       ├── app/                    # App Router pages
│       ├── components/             # UI, layout, standup, analytics components
│       ├── context/                # AuthContext
│       ├── hooks/                  # useAuth, useStandups
│       ├── lib/                    # Axios instances
│       └── types/                  # TypeScript interfaces
│
└── docker-compose.yml              # 4 PostgreSQL databases
```

<br />

---

<br />

## ◈ Deployment

| Service | Platform | Notes |
|---------|----------|-------|
| Spring Boot services | [Railway](https://railway.app) | Auto-detects Maven, 4 separate services |
| React frontend | [Vercel](https://vercel.com) | Connect GitHub repo, instant deploy |
| Production database | [Neon DB](https://neon.tech) | Serverless Postgres, free tier |

### Steps
1. Create 4 databases on Neon (one per service)
2. Deploy each Spring Boot service to Railway
3. Set environment variables (DB URL, JWT secret) in Railway dashboard
4. Deploy frontend to Vercel, set `NEXT_PUBLIC_*` env vars
5. Set up [UptimeRobot](https://uptimerobot.com) to ping `/health` every 5 min — keeps JVM warm

<br />

---

<br />

## ◈ Roadmap

- [x] Auth service — JWT, BCrypt, role-based users
- [x] Standup service — CRUD, team feed, JWT filter
- [x] Analytics service — heatmap, sprint summary, blocker reports
- [x] React frontend — dashboard, standup form, analytics pages
- [ ] Notification service — email reminders via `@Scheduled`
- [ ] API Gateway — Spring Cloud Gateway for single entry point
- [ ] Redis caching — cache analytics reports with 1-hour TTL
- [ ] Docker Compose for full stack (not just DBs)
- [ ] Unit tests — JUnit 5 + Mockito for service layer
- [ ] CI/CD — GitHub Actions pipeline

<br />

---

<br />

## ◈ System Design Highlights

**Stateless Authentication**
JWT tokens are self-contained — any service instance can validate
any token without hitting a database or shared session store.
Enables horizontal scaling with zero coordination overhead.

**Database Per Service**
Each microservice owns its schema. Analytics queries never
contend with standup writes. Services are independently deployable
and independently scalable.

**Fault Isolation**
If analytics-service goes down, standup posting and auth still work
perfectly. `StandupClient` returns empty list on failure — no cascade.

**Open/Closed Principle**
Adding a new analytics report type requires adding one new
`@Component` class that implements `ReportGenerator`. Zero changes
to `AnalyticsService` or the controller. Discovered via Spring's
dependency injection at startup.

<br />

---

<br />

## ◈ Interview Pitch

> *"I built DevSync — a microservices-based developer productivity
> platform using 4 Spring Boot services, React with Next.js,
> PostgreSQL on Neon, and Docker Compose for orchestration.
> It features stateless JWT authentication with role-based access
> control across three user types, a GitHub-style contribution
> heatmap, and auto-generated sprint summaries. I applied the
> Strategy design pattern for pluggable report generation —
> adding a new report type requires one new class and zero
> changes to existing code, directly implementing the Open/Closed
> Principle."*

<br />

---

<br />

## ◈ Contributing

Pull requests are welcome. For major changes, please open an issue first
to discuss what you would like to change.

```bash
# Fork the repo
# Create your feature branch
git checkout -b feature/your-feature-name

# Commit with conventional commits
git commit -m "feat: add Redis caching to analytics service"

# Push and open a PR
git push origin feature/your-feature-name
```

<br />

---

<br />

## ◈ License

Distributed under the MIT License. See `LICENSE` for more information.

<br />

---

<br />

<div align="center">

Built with patience, Spring Boot, and too much coffee ☕

<br />

**[⬆ back to top](#-devsync)**

</div>
