# Workspace

## Overview

pnpm workspace monorepo using TypeScript. EduCore - Nigerian K-12 School Management System prototype.

## Stack

- **Monorepo tool**: pnpm workspaces
- **Node.js version**: 24
- **Package manager**: pnpm
- **TypeScript version**: 5.9
- **API framework**: Express 5
- **Database**: PostgreSQL + Drizzle ORM (mock data used for prototype)
- **Validation**: Zod (`zod/v4`), `drizzle-zod`
- **API codegen**: Orval (from OpenAPI spec)
- **Build**: esbuild (CJS bundle)
- **Frontend**: React + Vite, TailwindCSS, shadcn/ui, Recharts, Lucide icons

## Structure

```text
artifacts-monorepo/
├── artifacts/
│   ├── api-server/         # Express API server with all 24 module routes
│   └── school-ms/          # React+Vite frontend - EduCore SMS
├── lib/                    # Shared libraries
│   ├── api-spec/           # OpenAPI spec + Orval codegen config
│   ├── api-client-react/   # Generated React Query hooks
│   ├── api-zod/            # Generated Zod schemas from OpenAPI
│   └── db/                 # Drizzle ORM schema + DB connection
├── scripts/
├── pnpm-workspace.yaml
├── tsconfig.base.json
├── tsconfig.json
└── package.json
```

## EduCore - School Management System

### School Context
- School Name: Heritage International School
- 4 branches: Victoria Island (Lagos), Lekki (Lagos), Ikeja (Lagos), Abuja
- 4 sections: Nursery, Primary, JSS (Junior Secondary), SSS (Senior Secondary)
- Nigerian curriculum (WAEC/NECO aligned)
- Currency: ₦ (Naira)
- Academic session: 2024/2025, Terms: First/Second/Third

### Modules (24)
1. Dashboard Analytics
2. Student Enrollment & Management
3. Staff Management (teaching + non-teaching)
4. Multi-Branch Administration
5. Academic Session & Term Management
6. Class & Section Management
7. Timetable Scheduling
8. Student Attendance Tracking
9. Staff Attendance Tracking
10. Gradebook & Result Management (WAEC A1-F9 grading)
11. Report Card Generation
12. Subject & Curriculum Management
13. Fee Management & Payment Tracking (₦)
14. Admissions Pipeline
15. Announcements & Notice Board
16. Library Management
17. Hostel Management
18. Transport/Bus Management
19. School Health Records
20. Examination Management (CBT-ready)
21. Learning Management System (LMS)
22. Messaging & Communication Hub
23. Role-based Access Control
24. Audit Logs & Reports

### Mock Data
All data is in `artifacts/api-server/src/routes/mockData.ts`
- 15 students, 15 staff, 4 branches, 10 classes
- Nigerian names, states, LGAs throughout
- Realistic fee amounts in Naira

## TypeScript & Composite Projects

Every package extends `tsconfig.base.json` which sets `composite: true`. The root `tsconfig.json` lists all packages as project references.

## Root Scripts

- `pnpm run build` — runs `typecheck` first, then recursively runs `build` in all packages
- `pnpm run typecheck` — runs `tsc --build --emitDeclarationOnly` using project references

## Codegen

Run codegen: `pnpm --filter @workspace/api-spec run codegen`
