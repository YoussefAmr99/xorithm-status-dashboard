# XOrithm Status Dashboard

A real-time server status monitoring dashboard built with **Angular 17**, **Tailwind CSS**, and **Firebase Authentication**.

## Features

- **Authentication** — Email/Password + Google OAuth via Firebase Auth
- **Dashboard** — Live server grid with color-coded status indicators
- **Filter & Sort** — Search by name/IP/location, filter by status, sort by any metric
- **Server Detail Modal** — Full server info with uptime bar, tags, and last-checked time
- **Global Health Banner** — Instant system-wide status summary at the top
- **Responsive** — Works on mobile, tablet, and desktop

## Tech Stack

| Layer            | Technology                                    |
| ---------------- | --------------------------------------------- |
| Framework        | Angular 17 (Standalone Components + Signals)  |
| Styling          | Tailwind CSS                                  |
| Authentication   | Firebase Auth (email/password + Google OAuth) |
| State Management | Angular Signals                               |
| Deployment       | Firebase                                      |

## Getting Started

### 1. Clone the repo

```bash
git clone https://github.com/YOUR_USERNAME/xorithm-status-dashboard.git
cd xorithm-status-dashboard
```

### 2. Install dependencies

```bash
npm install
```

### 3. Run locally

```bash
ng serve
```

Open [http://localhost:4200](http://localhost:4200)

Or use deployed web-app: (https://xorithm-status.web.app)
