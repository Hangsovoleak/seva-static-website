# SEVA DevOps Deployment Platform & CI/CD Master Handbook
### Enterprise-Grade Linux Administration, Nginx Server Management, Bash Automation, and GitHub Actions CI/CD

---

Welcome to the **SEVA DevOps Deployment Platform & CI/CD Master Handbook**. This handbook serves as a comprehensive, production-grade guide designed for developers, system administrators, and DevOps engineers maintaining the **SEVA Static Website** platform.

Every technique, command, and script in this manual reflects real-world industry standards, specifically configured for our **Ubuntu Linux** environment running an **Nginx** web server on **Port 81** with automated Bash deployments, rollbacks, and GitHub Actions CI/CD pipelines.

---

## Table of Contents
1. [Introduction: What is DevOps and CI/CD?](#1-introduction-what-is-devops-and-cicd)
2. [Command Execution Context & Privilege Management](#2-command-execution-context--privilege-management)
3. [Project Inspection & Pre-Deployment Audit](#3-project-inspection--pre-deployment-audit)
4. [Git Version Control & Branching Strategy](#4-git-version-control--branching-strategy)
5. [Linux Systems Administration & File Security](#5-linux-systems-administration--file-security)
6. [Nginx Web Server Architecture & Configuration](#6-nginx-web-server-architecture--configuration)
7. [Production Bash Automation Engine (`deploy.sh`)](#7-production-bash-automation-engine-deploysh)
8. [Backup Strategy, Archival & Disaster Recovery Runbook](#8-backup-strategy-archival--disaster-recovery-runbook)
9. [Automated Testing, Quality Gates & Health Verification](#9-automated-testing-quality-gates--health-verification)
10. [GitHub Actions CI/CD Pipeline Implementation](#10-github-actions-cicd-pipeline-implementation)
11. [Secrets Management & Infrastructure Security](#11-secrets-management--infrastructure-security)
12. [Observability, Logging & Real-Time Monitoring](#12-observability-logging--real-time-monitoring)
13. [Containerization Fundamentals: Docker & Docker Compose](#13-containerization-fundamentals-docker--docker-compose)
14. [Extending the Pipeline: Architecture for Dynamic Stacks](#14-extending-the-pipeline-architecture-for-dynamic-stacks)
15. [Troubleshooting Quick Reference & Runbook](#15-troubleshooting-quick-reference--runbook)
16. [Repository Architecture & Directory Standards](#16-repository-architecture--directory-standards)
17. [DevOps Engineering Portfolio & Technical Interview Guide](#17-devops-engineering-portfolio--technical-interview-guide)
18. [Operational Deployment Checklist & Commands Cheatsheet](#18-operational-deployment-checklist--commands-cheatsheet)

---

## 1. Introduction: What is DevOps and CI/CD?

### 1.1 Philosophy & Modern Engineering Practices
**DevOps** is a cultural, organizational, and technical movement that unites software development (**Dev**) and IT operations (**Ops**). Historically, developers wrote code in isolation and passed it to operations teams to deploy. This "wall of confusion" produced unpredictable release cycles, configuration drift, and frequent production outages.

Modern DevOps replaces silos with shared ownership, tight feedback loops, and extensive automation. It follows the **CAMS** framework:
* **Culture:** Cross-functional collaboration, shared accountability, and blameless post-mortems.
* **Automation:** Replacing error-prone manual commands with tested, repeatable scripts and pipelines.
* **Measurement:** Tracking deployment frequency, lead time for changes, mean time to recovery (MTTR), and error rates.
* **Sharing:** Transparent documentation, collaborative runbooks, and open communication.

### 1.2 Continuous Integration vs. Continuous Delivery vs. Continuous Deployment
Understanding the distinctions across the CI/CD spectrum is fundamental:

| Concept | Definition | Human Intervention Required? | Primary Benefit |
| :--- | :--- | :--- | :--- |
| **Continuous Integration (CI)** | Code is pushed to a shared repository multiple times a day; each push automatically triggers automated builds, syntax linters, and test suites. | No | Detects integration errors, broken syntax, and regression bugs within minutes of writing code. |
| **Continuous Delivery (CD)** | Code that passes all CI stages is automatically packaged and staged in a deployable state for production. | Yes (one-click manual approval) | Ensures every build is release-ready at any time while retaining business-level gatekeeping. |
| **Continuous Deployment (CD)** | Fully automated pipeline where every change that clears all automated quality gates is deployed directly to production. | No | Delivers features and security patches to end users with zero turnaround lag. |

### 1.3 End-to-End Architecture Flow & System Topology
The SEVA deployment platform follows a reliable automated lifecycle from local workstation to Ubuntu production server:

```text
 ┌────────────────────────────────────────────────────────────────────────┐
 │                        DEVELOPMENT ENVIRONMENT                         │
 │                                                                        │
 │   Developer Workstation                      Git Working Directory     │
 │   [ ~/Desktop/Projects/seva-static-website ] ──► (git commit)          │
 └───────────────────────────────────┬────────────────────────────────────┘
                                     │
                                     │ git push origin main
                                     ▼
 ┌────────────────────────────────────────────────────────────────────────┐
 │                      GITHUB CLOUD ECOSYSTEM                            │
 │                                                                        │
 │   GitHub Remote Repository (GitHub Actions Workflow Trigger)           │
 │   ├── Step 1: Code Checkout & Static Asset Verification                │
 │   ├── Step 2: HTML/CSS Linting & Integrity Checks                      │
 │   └── Step 3: Secure Runner Execution / SSH Dispatch                   │
 └───────────────────────────────────┬────────────────────────────────────┘
                                     │
                                     │ Automated Dispatch
                                     ▼
 ┌────────────────────────────────────────────────────────────────────────┐
 │                     UBUNTU PRODUCTION SERVER                           │
 │                                                                        │
 │   Bash Automation Engine: deploy.sh                                    │
 │   ├── 1. Snapshot Current Release   ──►  /var/www/seva_backups/        │
 │   ├── 2. Sync Clean Project Files   ──►  /var/www/seva/                │
 │   ├── 3. Enforce Strict Permissions ──►  Directories: 755, Files: 644  │
 │   ├── 4. Set Ownership              ──►  chown -R www-data:www-data    │
 │   ├── 5. Validate & Reload Nginx    ──►  sudo systemctl reload nginx   │
 │   └── 6. Execute HTTP Health Probe  ──►  curl -I http://localhost:81   │
 └───────────────────────────────────┬────────────────────────────────────┘
                                     │
                                     │ Serves Content
                                     ▼
 ┌────────────────────────────────────────────────────────────────────────┐
 │                       INTERNET & END USERS                             │
 │                                                                        │
 │   Web Browsers & Mobile Clients accessing http://localhost:81          │
 └────────────────────────────────────────────────────────────────────────┘
```

---

## 2. Command Execution Context & Privilege Management

### 2.1 Execution Environments
In DevOps, running a command in the incorrect execution context can lead to failed pipelines or host instability. Always verify which terminal environment you are operating in:

| Environment | Host / Context | Purpose | Example Commands |
| :--- | :--- | :--- | :--- |
| **Local Ubuntu Terminal** | Host OS workstation (`hangsovoleak`) | Developing code, testing locally, running Git commands, executing local bash deployment scripts. | `git status`<br>`./deploy.sh`<br>`curl -I http://localhost:81` |
| **Remote Production Shell** | Remote server accessed via SSH (`ssh deploy@server`) | Managing system services, reading system logs, configuring firewall rules, performing server-side maintenance. | `sudo systemctl status nginx`<br>`sudo journalctl -u nginx -n 50`<br>`sudo ufw status` |
| **GitHub Actions Runner** | Ephemeral Ubuntu VM hosted in GitHub cloud | Running automated CI jobs, building containers, running linters, dispatching release jobs. | `actions/checkout@v4`<br>`ssh -i id_rsa ...`<br>`rsync -avz ...` |
| **AI Coding Assistant** | Antigravity / Pair-Programming Agent | Generating scripts, conducting architectural reviews, inspecting configs, analyzing diffs. | Reviewing Nginx configs, refactoring bash logic. |

### 2.2 User Privilege Separation
Security on Linux rests upon the **Principle of Least Privilege**: a user or process should only have the minimum permissions necessary to complete its assigned task.

* **Regular User Account (`hangsovoleak`):**
  * Used for daily engineering, cloning repositories, editing code, committing to Git, and writing scripts.
  * *Never* run standard Git or text editor commands with `sudo`.
* **Web Server System User (`www-data`):**
  * A dedicated unprivileged system account created by Nginx on Ubuntu.
  * Used by the Nginx worker processes to read static assets (`/var/www/seva`) and serve HTTP responses.
  * This user has no interactive login shell (`/usr/sbin/nologin`), preventing attackers from gaining a shell if Nginx is compromised.
* **Superuser Administrator (`root` / `sudo`):**
  * Used exclusively for system-level actions: modifying system configuration files in `/etc/`, reloading system services, managing firewall rules, or creating directories in `/var/www/`.

### 2.3 Sudo Best Practices & Safety Boundaries
```bash
# CORRECT: Run git operations as your normal user
git status
git commit -m "Update homepage hero"

# WRONG: Do NOT run git commands with sudo!
# Running git with sudo changes ownership of .git files to root, breaking future git commands.
sudo git pull origin main   # AVOID THIS

# CORRECT: Use sudo only for administrative actions
sudo systemctl reload nginx
sudo nginx -t
sudo chown -R www-data:www-data /var/www/seva
```

---

## 3. Project Inspection & Pre-Deployment Audit

Before triggering a deployment, always conduct a structured pre-deployment audit to ensure application readiness.

### 3.1 Inspecting Application Architecture
Inspect the workspace to determine application type, entry point, and required deployment targets:
```bash
# Navigate to the workspace
cd ~/Desktop/Projects/seva-static-website

# 1. Check directory tree and identify entry points
ls -la

# 2. Verify git status and branch
git status

# 3. Check for essential web files
test -f index.html && echo "Entry point index.html verified."
test -f style.css && echo "Stylesheet style.css verified."
test -f script.js && echo "JavaScript script.js verified."
```

### 3.2 Pre-Deployment Verification Checklist
1. **Working Tree Cleanliness:** Ensure all intended edits are committed or stashed (`git status`).
2. **Path Integrity:** Ensure all asset links (`<img src="...">`, `<link href="...">`, `<script src="...">`) use relative paths or correct root paths so they resolve properly under `/var/www/seva`.
3. **No Dangling Artifacts:** Ensure no temporary files (`.DS_Store`, editor swap files `*.swp`, test logs) will be copied into the web root.

---

## 4. Git Version Control & Branching Strategy

### 4.1 Git Fundamentals & Working Tree Hygiene
Version control enables team collaboration, provides complete historical accountability, and powers automated CI/CD triggers.

```bash
# Check repository status and current branch
git status

# View recent commit history with visual graph
git log --graph --oneline --decorate -n 10

# Check remote repository URL
git remote -v
```

### 4.2 Branching Model: Feature Branching & Trunk Stability
Production deployments should always originate from a stable branch (`main`). Developers should isolate active work in feature branches:

```bash
# 1. Ensure you have the latest updates from main
git checkout main
git pull origin main

# 2. Create and switch to a dedicated feature branch
git checkout -b feature/donate-button-redesign

# 3. Make your changes, then stage and commit with clear intent
git add index.html style.css
git commit -m "feat(ui): improve donation button responsiveness and hover styles"

# 4. Return to main and merge the tested feature
git checkout main
git merge feature/donate-button-redesign

# 5. Push to GitHub to trigger automated CI/CD pipeline
git push origin main
```

### 4.3 Commit Conventions
Adopt structured commit prefixes to make the Git log readable and auditable:
* `feat:` A new feature or capability.
* `fix:` A bug fix.
* `docs:` Documentation-only changes.
* `style:` Formatting, spacing, or CSS presentation changes.
* `refactor:` Code restructuring without behavioral changes.
* `ci:` Changes to CI/CD workflows, deployment scripts, or configurations.

### 4.4 `.gitignore` Architecture: Guarding Secrets & System Artifacts
Create or update `.gitignore` in the project root to prevent tracking unwanted files:

```gitignore
# System and OS Files
.DS_Store
Thumbs.db

# Editor Configurations
.vscode/
.idea/
*.swp
*.swo

# Temporary Files and Logs
*.log
/tmp/
/scratch/

# Backup Files and Archives
*.tar.gz
*.zip
*.bak

# Environment and Credentials (CRITICAL: Never commit secrets)
.env
.env.local
*.pem
*.key
id_rsa
id_ed25519
```

---

## 5. Linux Systems Administration & File Security

### 5.1 Linux Filesystem Hierarchy for Web Services
On Ubuntu, specific directories have standardized roles in web infrastructure:
* `/var/www/`: Standard parent directory for web applications.
  * `/var/www/seva/`: The active production web root served by Nginx.
  * `/var/www/seva_backups/`: Dedicated archive directory for timestamped deployment snapshots.
* `/etc/nginx/`: Nginx server configurations, SSL certificates, and virtual host blocks.
* `/var/log/nginx/`: Access logs (`access.log`) and error logs (`error.log`).

### 5.2 Linux File Permissions Deep Dive: Octal Notation & Bitmasks
Every Linux file and directory has permissions assigned to three entities:
1. **User (Owner - `u`):** The account that owns the file.
2. **Group (`g`):** The group that owns the file.
3. **Others (`o`):** Every other user on the system.

Permissions are represented by three bits: **Read (`r` = 4)**, **Write (`w` = 2)**, and **Execute (`x` = 1)**.

```text
 ┌───────────────┬──────────────────────────────┬──────────────┐
 │ Octal Value   │ Binary / Symbolic Notation   │ Permission   │
 ├───────────────┼──────────────────────────────┼──────────────┤
 │ 7 (4 + 2 + 1) │ rwx                          │ Read + Write + Execute │
 │ 6 (4 + 2 + 0) │ rw-                          │ Read + Write           │
 │ 5 (4 + 0 + 1) │ r-x                          │ Read + Execute         │
 │ 4 (4 + 0 + 0) │ r--                          │ Read-only              │
 └───────────────┴──────────────────────────────┴──────────────┘
```

#### Production Standards:
* **Directories: `755` (`drwxr-xr-x`)**
  * Owner has full access (`rwx` = 7).
  * Group and Others can read and enter (`r-x` = 5). Necessary for Nginx (`www-data`) to traverse directories.
* **Files: `644` (`-rw-r--r--`)**
  * Owner can read and write (`rw-` = 6).
  * Group and Others can only read (`r--` = 4). Nginx can read the file; no unauthorized user can overwrite it.

### 5.3 The Danger of `chmod 777`
> **CRITICAL SECURITY RULE:** Never execute `chmod -R 777` on a web root or production server.
>
> `777` grants **Read, Write, and Execute** permissions to **everyone** on the machine. Any process or compromised unprivileged service can overwrite your web files, inject malicious JavaScript, append cryptominers, or deface the website.

### 5.4 Ownership Management (`chown`)
To ensure Nginx worker processes can read your files and your server stays secure, assign web directory ownership to `www-data`:
```bash
# Set ownership recursively to www-data user and www-data group
sudo chown -R www-data:www-data /var/www/seva

# Verify ownership and permissions
ls -ld /var/www/seva
ls -l /var/www/seva/
```

### 5.5 Systemd Service Lifecycle Management (`systemctl`)
`systemd` is the init system and service manager on modern Ubuntu:

```bash
# Check if Nginx is active, running, and healthy
sudo systemctl status nginx

# Gracefully reload Nginx configuration (zero downtime, keeps active connections open)
sudo systemctl reload nginx

# Restart Nginx completely (terminates worker processes and rebinds ports)
sudo systemctl restart nginx

# Ensure Nginx automatically boots on server restart
sudo systemctl enable nginx
```

### 5.6 Real-Time Kernel & Service Logging (`journalctl`)
When a service fails to start or reload, use `journalctl` to inspect detailed systemd messages:

```bash
# View the last 50 log lines for Nginx without truncation or pagination
sudo journalctl -u nginx.service -n 50 --no-pager

# Stream live systemd logs for Nginx in real time
sudo journalctl -u nginx.service -f
```

---

## 6. Nginx Web Server Architecture & Configuration

### 6.1 Nginx Process Architecture
Nginx employs an asynchronous, event-driven, non-blocking architecture:
* **Master Process:** Runs with root privileges. Reads and validates configurations, binds ports (such as port 81), and manages worker processes.
* **Worker Processes:** Run as the unprivileged `www-data` user. Each worker can handle thousands of concurrent client HTTP connections using efficient event notification mechanisms (`epoll` on Linux).

### 6.2 Configuration Architecture: `sites-available` vs `sites-enabled`
Ubuntu organizes Nginx virtual hosts using two directories:
* `/etc/nginx/sites-available/`: Stores all virtual host server configurations, whether active or inactive.
* `/etc/nginx/sites-enabled/`: Stores symbolic links (**symlinks**) pointing to files in `sites-available`. Nginx only loads configs linked here.

```bash
# Enable a site by creating a symlink
sudo ln -sf /etc/nginx/sites-available/seva /etc/nginx/sites-enabled/seva

# Disable a site by deleting the symlink (preserves the actual config file)
sudo rm /etc/nginx/sites-enabled/seva
```

### 6.3 SEVA Production Server Block Configuration (Port 81)
Below is the production-grade Nginx server configuration for SEVA, including custom security headers, caching optimizations, and gzip compression.

File location: `/etc/nginx/sites-available/seva`

```nginx
server {
    listen 81;
    listen [::]:81;
    server_name localhost;

    # Primary web root directory
    root /var/www/seva;
    index index.html index.htm;

    # Character set
    charset utf-8;

    # Security Headers
    add_header X-Frame-Options "SAMEORIGIN" always;
    add_header X-Content-Type-Options "nosniff" always;
    add_header X-XSS-Protection "1; mode=block" always;
    add_header Referrer-Policy "strict-origin-when-cross-origin" always;

    # Gzip Compression for Fast Page Delivery
    gzip on;
    gzip_vary on;
    gzip_min_length 1024;
    gzip_proxied expired no-cache no-store private auth;
    gzip_types text/plain text/css text/xml text/javascript application/x-javascript application/javascript application/xml application/json image/svg+xml;

    # Static Asset Caching
    location ~* \.(jpg|jpeg|png|gif|ico|css|js|svg|woff|woff2|ttf|eot)$ {
        expires 30d;
        add_header Cache-Control "public, no-transform";
        access_log off;
    }

    # Primary routing with clean fallback
    location / {
        try_files $uri $uri/ =404;
    }

    # Custom Error Pages
    error_page 404 /index.html;
    error_page 500 502 503 504 /50x.html;
    location = /50x.html {
        root /usr/share/nginx/html;
    }

    # Dedicated Logging
    access_log /var/log/nginx/seva_access.log;
    error_log /var/log/nginx/seva_error.log warn;
}
```

### 6.4 Configuration Validation & Graceful Reloads
> **GOLDEN RULE:** Always test Nginx configuration syntax before reloading the service. A syntax error will cause the reload to fail or disrupt running sites.

```bash
# 1. Test configuration syntax
sudo nginx -t

# 2. Only if the test succeeds, reload Nginx without dropping client connections
sudo systemctl reload nginx
```

### 6.5 Linux Firewall Setup (`ufw`)
Ensure Ubuntu's Uncomplicated Firewall (UFW) permits inbound traffic on Port 81:

```bash
# Check UFW status
sudo ufw status

# Allow inbound traffic on port 81
sudo ufw allow 81/tcp comment "SEVA Web Server"

# Reload firewall rules
sudo ufw reload
```

---

## 7. Production Bash Automation Engine (`deploy.sh`)

Automating deployments with a Bash script ensures that every release is executed identically, eliminates human error, generates safety backups, and confirms application health before concluding.

### 7.1 Script Architecture & Safety Flags
Our script employs strict Bash flags:
* `set -euo pipefail`:
  * `-e`: Exit immediately if any command returns a non-zero exit code.
  * `-u`: Treat unset variables as errors and exit immediately.
  * `-o pipefail`: If any command in a pipeline fails, return the error code of that failing command rather than masking it.

### 7.2 Full Production Script Implementation
File location: `/home/hangsovoleak/Desktop/Projects/seva-static-website/deploy.sh`

```bash
#!/usr/bin/env bash
# ==============================================================================
# SEVA Static Website - Production Deployment Automation Engine
# Target: Ubuntu Server / Nginx Port 81
# ==============================================================================
set -euo pipefail

# Configuration Variables
PROJECT_DIR="$(cd "$(dirname "${BASH_SOURCE[0]}")" && pwd)"
WEB_ROOT="/var/www/seva"
BACKUP_DIR="/var/www/seva_backups"
LOG_FILE="$BACKUP_DIR/deployment.log"
TIMESTAMP="$(date +%Y%m%d_%H%M%S)"
PORT="81"
HEALTH_URL="http://localhost:${PORT}"

echo "============================================================"
echo " Starting SEVA Deployment - ${TIMESTAMP}"
echo " Source: ${PROJECT_DIR}"
echo " Target: ${WEB_ROOT}"
echo "============================================================"

# Step 1: Ensure required directories exist
echo "[1/6] Preparing directory structures..."
sudo mkdir -p "${WEB_ROOT}"
sudo mkdir -p "${BACKUP_DIR}"

# Step 2: Create a timestamped backup of the current live deployment
if [ -d "${WEB_ROOT}" ] && [ "$(ls -A "${WEB_ROOT}")" ]; then
    BACKUP_ARCHIVE="${BACKUP_DIR}/seva_${TIMESTAMP}.tar.gz"
    echo "[2/6] Backing up live deployment to: ${BACKUP_ARCHIVE}"
    sudo tar -czf "${BACKUP_ARCHIVE}" -C "${WEB_ROOT}" .
    echo "      Backup created successfully."
else
    echo "[2/6] Notice: Web root is empty. Skipping initial backup."
fi

# Step 3: Synchronize project files to web root (excluding git and temp files)
echo "[3/6] Deploying files to ${WEB_ROOT}..."
if command -v rsync &> /dev/null; then
    sudo rsync -av --delete \
        --exclude='.git' \
        --exclude='.github' \
        --exclude='.agents' \
        --exclude='deploy.sh' \
        --exclude='DEVOPS_CICD_GUIDE.md' \
        --exclude='*.tar.gz' \
        "${PROJECT_DIR}/" "${WEB_ROOT}/"
else
    # Fallback to cp if rsync is not installed
    sudo cp -a "${PROJECT_DIR}/." "${WEB_ROOT}/"
    sudo rm -rf "${WEB_ROOT}/.git" "${WEB_ROOT}/.github" "${WEB_ROOT}/deploy.sh" "${WEB_ROOT}/DEVOPS_CICD_GUIDE.md"
fi

# Step 4: Enforce strict file permissions and ownership
echo "[4/6] Hardening permissions and ownership..."
sudo find "${WEB_ROOT}" -type d -exec chmod 755 {} +
sudo find "${WEB_ROOT}" -type f -exec chmod 644 {} +
sudo chown -R www-data:www-data "${WEB_ROOT}"

# Step 5: Validate and reload Nginx
echo "[5/6] Validating Nginx configuration..."
sudo nginx -t
sudo systemctl reload nginx
echo "      Nginx reloaded successfully."

# Step 6: HTTP Health Check Probe
echo "[6/6] Executing HTTP health verification on ${HEALTH_URL}..."
HTTP_STATUS=$(curl -o /dev/null -s -w "%{http_code}\n" "${HEALTH_URL}")

if [ "${HTTP_STATUS}" -eq 200 ]; then
    echo "============================================================"
    echo " Deployment SUCCESSFUL! Health check HTTP 200 OK"
    echo "============================================================"
    echo "[$(date '+%Y-%m-%d %H:%M:%S')] SUCCESS: Deployed release ${TIMESTAMP} (HTTP 200)" | sudo tee -a "${LOG_FILE}" > /dev/null
else
    echo "!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!"
    echo " HEALTH CHECK FAILED: Received HTTP status code ${HTTP_STATUS}"
    echo " Review server logs: sudo journalctl -u nginx -n 20"
    echo " Consider running rollback to restore prior release."
    echo "!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!"
    echo "[$(date '+%Y-%m-%d %H:%M:%S')] FAILED: Release ${TIMESTAMP} returned HTTP ${HTTP_STATUS}" | sudo tee -a "${LOG_FILE}" > /dev/null
    exit 1
fi
```

### 7.3 Making the Script Executable & Running It
```bash
# Grant execute permissions to the script
chmod u+x deploy.sh

# Run the deployment
./deploy.sh
```

---

## 8. Backup Strategy, Archival & Disaster Recovery Runbook

### 8.1 Automated Timestamped Snapshotting
Every run of `deploy.sh` automatically archives the current state of `/var/www/seva` into `/var/www/seva_backups/` with a format of `seva_YYYYMMDD_HHMMSS.tar.gz`.

To inspect all available snapshots:
```bash
ls -lh /var/www/seva_backups/
```

### 8.2 Backup Retention Policy
Over time, backups accumulate and consume disk space. Implement a retention policy to keep the last 10 snapshots and prune older ones:

```bash
# One-liner to keep the latest 10 backups and remove older archives
cd /var/www/seva_backups && ls -t seva_*.tar.gz | tail -n +11 | xargs -r sudo rm --
```

### 8.3 Emergency 30-Second Rollback Runbook
If a newly deployed release contains a breaking bug, faulty stylesheet, or broken markup, execute this rollback procedure immediately:

```bash
# Step 1: Identify the most recent known-good backup
cd /var/www/seva_backups
ls -lt seva_*.tar.gz | head -n 5

# Step 2: Define target backup variable (replace with chosen timestamp)
TARGET_BACKUP=$(ls -t /var/www/seva_backups/seva_*.tar.gz | head -n 2 | tail -n 1)
echo "Rolling back to: $TARGET_BACKUP"

# Step 3: Clear the compromised web root safely
sudo rm -rf /var/www/seva/*

# Step 4: Extract the snapshot back into the web root
sudo tar -xzf "$TARGET_BACKUP" -C /var/www/seva/

# Step 5: Re-enforce permissions and ownership
sudo find /var/www/seva -type d -exec chmod 755 {} +
sudo find /var/www/seva -type f -exec chmod 644 {} +
sudo chown -R www-data:www-data /var/www/seva

# Step 6: Reload Nginx and verify recovery
sudo systemctl reload nginx
curl -I http://localhost:81
```

---

## 9. Automated Testing, Quality Gates & Health Verification

A robust CI/CD pipeline establishes automated quality gates that block defective code before it reaches end users.

### 9.1 Static Asset & Markup Validation
Before shipping files to production, run static validation checks:
* **HTML Validation:** Ensure all HTML tags are closed and syntax is valid.
* **Asset Availability:** Ensure images and scripts referenced in `index.html` exist on the disk.

```bash
# Quick local verification of core files
test -s index.html && echo "index.html exists and is non-empty."
test -s style.css && echo "style.css exists and is non-empty."
test -s script.js && echo "script.js exists and is non-empty."

# Check for broken local image links referenced in index.html
grep -oP 'src="images/[^"]+"' index.html | cut -d'"' -f2 | while read img; do
    if [ ! -f "$img" ]; then
        echo "WARNING: Missing asset $img"
    fi
done
```

### 9.2 Automated HTTP Probing (`curl`)
Health checks must verify that the web server is answering requests with a clean `200 OK` response code.

```bash
# Check HTTP response header
curl -I http://localhost:81

# Extract only the status code programmatically
HTTP_STATUS=$(curl -o /dev/null -s -w "%{http_code}\n" http://localhost:81)
echo "Server HTTP Status: $HTTP_STATUS"
```

### 9.3 Synthetic Response Body Verification
Ensure that the web server is returning the actual application rather than an empty file or default Nginx welcome page:

```bash
# Check if key brand text exists in the served HTML
curl -s http://localhost:81 | grep -q "SEVA" && echo "Health verification passed: SEVA brand found in HTML."
```

---

## 10. GitHub Actions CI/CD Pipeline Implementation

### 10.1 Pipeline Concepts
* **Workflow:** An automated process defined in YAML under `.github/workflows/`.
* **Events (`on`):** Triggers that initiate the workflow (e.g., `push` to `main`, `pull_request`).
* **Jobs:** A set of steps executed on the same runner VM.
* **Steps:** Individual tasks executing shell commands or pre-built GitHub Actions.

### 10.2 Workflow Specification (`.github/workflows/deployment.yml`)
Place this workflow file in your repository at `.github/workflows/deployment.yml`:

```yaml
name: SEVA Production CI/CD Pipeline

on:
  push:
    branches:
      - main
  pull_request:
    branches:
      - main
  workflow_dispatch:

jobs:
  lint-and-validate:
    name: Code Quality & Integrity Gates
    runs-on: ubuntu-latest
    steps:
      - name: Checkout Source Code
        uses: actions/checkout@v4

      - name: Validate Core Files Presence
        run: |
          echo "Verifying presence of critical project files..."
          test -s index.html || (echo "Error: index.html missing or empty" && exit 1)
          test -s style.css || (echo "Error: style.css missing or empty" && exit 1)
          test -s script.js || (echo "Error: script.js missing or empty" && exit 1)
          echo "All core files present and verified."

      - name: Verify HTML Structure
        run: |
          echo "Checking HTML structure..."
          grep -q "<!DOCTYPE html>" index.html || (echo "Missing DOCTYPE" && exit 1)
          grep -q "</html>" index.html || (echo "Missing closing html tag" && exit 1)
          echo "Basic HTML structure checks passed."

  deploy:
    name: Deploy to Ubuntu Server
    needs: lint-and-validate
    if: github.ref == 'refs/heads/main' && github.event_name == 'push'
    runs-on: ubuntu-latest
    environment: production
    steps:
      - name: Checkout Source Code
        uses: actions/checkout@v4

      - name: Deploy via SSH to Production
        uses: appleboy/ssh-action@v1.0.3
        with:
          host: ${{ secrets.SSH_HOST }}
          username: ${{ secrets.SSH_USERNAME }}
          key: ${{ secrets.SSH_PRIVATE_KEY }}
          port: ${{ secrets.SSH_PORT || 22 }}
          script: |
            set -e
            echo "Pulling latest code changes on production host..."
            cd ~/Desktop/Projects/seva-static-website
            git checkout main
            git pull origin main
            
            echo "Executing production deployment script..."
            ./deploy.sh
```

---

## 11. Secrets Management & Infrastructure Security

### 11.1 Secret Hygiene & Threat Modeling
* **Never commit credentials:** API tokens, private SSH keys, and passwords must never be stored in Git repositories.
* **Use GitHub Secrets:** Encrypted environment variables stored in GitHub Settings -> Secrets and Variables -> Actions.
* **Ephemeral tokens:** Prefer short-lived tokens and restricted keys over root passwords.

### 11.2 Generating Dedicated Deploy SSH Keys
Generate a dedicated, modern ED25519 key pair specifically for GitHub Actions deployment:

```bash
# Generate dedicated deploy key (do not use your personal master key)
ssh-keygen -t ed25519 -C "github-actions-seva-deploy" -f ~/.ssh/seva_deploy_key

# Output the public key to append to authorized_keys
cat ~/.ssh/seva_deploy_key.pub >> ~/.ssh/authorized_keys

# Set strict permissions on SSH files
chmod 700 ~/.ssh
chmod 600 ~/.ssh/authorized_keys
```

### 11.3 Configuring GitHub Repository Secrets and Variables
In your GitHub repository, navigate to **Settings** > **Secrets and variables** > **Actions** and add:

* **Repository Secrets:**
  * `SSH_PRIVATE_KEY`: Content of the private key (`cat ~/.ssh/seva_deploy_key`).
  * `SSH_USERNAME`: Your server username (`hangsovoleak`).
* **Repository Variables:**
  * `SSH_HOST`: Your server's public IP address or domain name.
  * `SSH_PORT`: Your SSH port (default: `22`).

---

## 12. Observability, Logging & Real-Time Monitoring

### 12.1 Nginx Log Architecture
Nginx maintains two distinct logs:
* **Access Log (`/var/log/nginx/access.log` or `/var/log/nginx/seva_access.log`):** Records every HTTP request received, including client IP, timestamp, HTTP method, URI, status code, and user agent.
* **Error Log (`/var/log/nginx/error.log` or `/var/log/nginx/seva_error.log`):** Records server-level warnings, permission errors, missing files, and configuration issues.

### 12.2 Real-Time Log Streaming & Filter Recipes
```bash
# Follow access requests in real-time
sudo tail -f /var/log/nginx/access.log

# Follow error logs in real-time
sudo tail -f /var/log/nginx/error.log

# Filter access log for 4xx client errors and 5xx server errors
sudo awk '$9 >= 400 {print $1, $4, $7, $9}' /var/log/nginx/access.log

# Count requests per client IP address (top 10 visitors)
sudo awk '{print $1}' /var/log/nginx/access.log | sort | uniq -c | sort -nr | head -n 10
```

### 12.3 Deployment Audit Logging
The SEVA deployment script logs all deployment events to `/var/www/seva_backups/deployment.log`:

```bash
# View the deployment history log
cat /var/www/seva_backups/deployment.log
```

### 12.4 System Resource Monitoring
```bash
# Check listening network ports to verify Nginx is on Port 81
sudo ss -ltnp | grep ':81'

# Check available disk storage (ensure /var/www has adequate space)
df -h /var/www

# Check system memory and CPU utilization
htop || top -b -n 1 | head -n 15
```

---

## 13. Containerization Fundamentals: Docker & Docker Compose

Containerization packages an application alongside its runtime, dependencies, and web server configuration into an immutable, portable image that runs consistently across development, testing, and production.

### 13.1 Production `Dockerfile` for SEVA Static Website
Create a `Dockerfile` in the root of the project:

```dockerfile
# Use minimal, secure Alpine Linux with Nginx
FROM nginx:alpine

# Remove default Nginx website files
RUN rm -rf /usr/share/nginx/html/*

# Copy website assets into Nginx web root
COPY . /usr/share/nginx/html/

# Remove development and pipeline files from container image
RUN rm -f /usr/share/nginx/html/deploy.sh \
          /usr/share/nginx/html/DEVOPS_CICD_GUIDE.md \
          /usr/share/nginx/html/Dockerfile \
          /usr/share/nginx/html/docker-compose.yml

# Expose port 80 inside the container
EXPOSE 80

# Run Nginx in foreground
CMD ["nginx", "-g", "daemon off;"]
```

### 13.2 Multi-Container Orchestration (`docker-compose.yml`)
Create a `docker-compose.yml` to run the containerized site bound to host **Port 81**:

```yaml
version: '3.8'

services:
  seva-web:
    build:
      context: .
      dockerfile: Dockerfile
    container_name: seva_website
    restart: always
    ports:
      - "81:80"
    healthcheck:
      test: ["CMD", "wget", "-qO-", "http://localhost/"]
      interval: 30s
      timeout: 3s
      retries: 3
```

### 13.3 Essential Docker Commands
```bash
# Build the container image
docker compose build

# Start the container in background mode
docker compose up -d

# Check running container status
docker compose ps

# View container logs
docker compose logs -f

# Stop container
docker compose down
```

---

## 14. Extending the Pipeline: Architecture for Dynamic Stacks

As applications evolve beyond static HTML/CSS, the core DevOps principles (linting, automated deployment, permission hardening, health checks, rollback safety) remain identical while adapting the build and runtime stages.

```text
 ┌────────────────────────────────────────────────────────────────────────┐
 │                      STACK ARCHITECTURE COMPARISON                     │
 ├───────────────────┬──────────────────────────┬─────────────────────────┤
 │ Application Stack │ Build / Package Phase    │ Runtime Architecture    │
 ├───────────────────┼──────────────────────────┼─────────────────────────┤
 │ Static Website    │ None (Direct Asset Sync) │ Nginx Direct Static File│
 │ (HTML/CSS/JS)     │                          │ Serving                 │
 ├───────────────────┼──────────────────────────┼─────────────────────────┤
 │ Single-Page App   │ npm install              │ Nginx serves built      │
 │ (React, Vue, Vite)│ npm run build            │ static /dist bundle     │
 ├───────────────────┼──────────────────────────┼─────────────────────────┤
 │ Python Backend    │ pip install -r reqs.txt  │ Gunicorn / Uvicorn WSGI │
 │ (FastAPI, Django) │ database migrations      │ proxied behind Nginx    │
 └───────────────────┴──────────────────────────┴─────────────────────────┘
```

### 14.1 Single-Page Applications (React / Vue / Vite)
* **Build Step:** Run `npm ci && npm run build`.
* **Deploy Target:** Copy the generated `dist/` or `build/` folder into `/var/www/project`.
* **Nginx Configuration:** Configure `try_files $uri $uri/ /index.html;` to allow client-side routing.

### 14.2 Python Applications (FastAPI / Django)
* **Application Server:** Run your application using a WSGI/ASGI server like Gunicorn or Uvicorn managed by systemd.
* **Nginx as Reverse Proxy:**
```nginx
location / {
    proxy_pass http://127.0.0.1:8000;
    proxy_set_header Host $host;
    proxy_set_header X-Real-IP $remote_addr;
    proxy_set_header X-Forwarded-For $proxy_add_x_forwarded_for;
}
```

---

## 15. Troubleshooting Quick Reference & Runbook

| Symptom / Error | Root Cause | Diagnostic Command | Safe Resolution |
| :--- | :--- | :--- | :--- |
| **`HTTP 403 Forbidden`** | Web server (`www-data`) lacks read permissions or cannot traverse directories. | `ls -ld /var/www/seva`<br>`ls -l /var/www/seva/` | Run:<br>`sudo chown -R www-data:www-data /var/www/seva`<br>`sudo find /var/www/seva -type d -exec chmod 755 {} +`<br>`sudo find /var/www/seva -type f -exec chmod 644 {} +` |
| **`Address already in use` (Port 81 or 80)** | Another service (such as Apache or a dangling Nginx process) is bound to the port. | `sudo ss -ltnp \| grep ':81'` | Identify conflicting PID and stop it:<br>`sudo systemctl stop apache2`<br>or reassign the conflicting service's port. |
| **Nginx test failed (`nginx -t`)** | Syntax error, missing semicolon, or invalid directive in config file. | `sudo nginx -t` | Inspect error line number output by `nginx -t`, edit `/etc/nginx/sites-available/seva`, and test again. |
| **`HTTP 404 Not Found`** | Missing `index.html` in root path or incorrect `root` directive in Nginx configuration. | `cat /etc/nginx/sites-available/seva \| grep root`<br>`ls -la /var/www/seva` | Ensure `/var/www/seva/index.html` exists and matches the `root` path specified in Nginx. |
| **`HTTP 502 Bad Gateway`** | Upstream application server (Python/Node) is stopped or crashed. | `sudo systemctl status app.service` | Check application service logs and restart application worker process. |
| **`Permission denied (publickey)` (SSH)** | Missing or mismatched SSH public key in server's `~/.ssh/authorized_keys`. | `tail -f /var/log/auth.log` | Verify public key is appended to `~/.ssh/authorized_keys` and directory permissions are `700` (`600` for file). |
| **`No space left on device`** | Disk partition filled by old backups or oversized system logs. | `df -h`<br>`ncdu /var` | Prune old backups in `/var/www/seva_backups/` and vacuum systemd logs (`sudo journalctl --vacuum-size=100M`). |
| **Health Check Failure in `deploy.sh`** | Nginx failed to reload, port 81 firewall blocked, or syntax error occurred. | `curl -v http://localhost:81`<br>`sudo systemctl status nginx` | Review script output, verify Nginx status, and run rollback procedure if necessary. |

---

## 16. Repository Architecture & Directory Standards

A clean, predictable directory structure ensures team alignment and seamless automation:

```text
seva-static-website/
├── .github/
│   └── workflows/
│       └── deployment.yml      # Automated GitHub Actions CI/CD pipeline
├── images/
│   ├── seva-logo-hd.png        # High-resolution branding assets
│   ├── seva-logo-white.png     # Alternate white logo for navigation
│   └── *.jpg                   # Optimized imagery for programs and projects
├── DEVOPS_CICD_GUIDE.md        # Comprehensive DevOps & CI/CD Master Handbook
├── deploy.sh                   # Production Bash deployment automation engine
├── index.html                  # Primary website homepage entry point
├── mission-vision.html         # Mission & vision organizational page
├── privacy.html                # Privacy policy legal compliance page
├── terms.html                  # Terms of service page
├── script.js                   # Interactive UI scripts and client-side logic
├── style.css                   # Core CSS stylesheet and design system
└── .gitignore                  # Git tracking exclusion definitions
```

---

## 17. DevOps Engineering Portfolio & Technical Interview Guide

### 17.1 How to Present this Project to Hiring Managers
When presenting the SEVA platform during engineering interviews, frame your work around **business impact, reliability, and automated engineering**:

> *"I engineered the production infrastructure and automated deployment lifecycle for the SEVA web platform on Ubuntu Linux. Rather than treating deployment as an afterthought, I architected a zero-downtime release workflow featuring automated timestamped snapshots, strict Linux permission enforcement, Nginx server tuning on Port 81, and synthetic curl health checks. Furthermore, I integrated GitHub Actions CI/CD to eliminate manual release steps, ensuring every push to main is validated and deployed with an automated rollback safety net."*

### 17.2 Frequently Asked DevOps Interview Questions

#### Q1: Why did you use `sudo systemctl reload nginx` instead of `restart` in `deploy.sh`?
**Model Answer:**
`restart` stops the Nginx master and worker processes completely, terminating in-flight connections and causing momentary downtime. In contrast, `reload` instructs the master process to parse the new configuration and spawn new worker processes seamlessly while allowing existing workers to gracefully complete active requests before terminating. This achieves **zero-downtime** configuration updates.

#### Q2: Why are file permissions set to `644` and directory permissions to `755`?
**Model Answer:**
Directories require execute (`x`) permissions for the operating system and web server user (`www-data`) to traverse into them. Files only require read (`r`) permissions for Nginx to serve them over HTTP. Granting write (`w`) permissions only to the owner prevents unauthorized users or services from modifying files, and denying execute (`x`) on files prevents malicious script execution in the web root.

#### Q3: How does your deployment script prevent broken releases from remaining live?
**Model Answer:**
The script implements post-deployment synthetic HTTP health verification using `curl -o /dev/null -s -w "%{http_code}\n" http://localhost:81`. If the response status code is not `200 OK`, the script immediately exits with a non-zero exit code (`exit 1`), logs the failure with a timestamp, and alerts the operator to trigger our tested rollback runbook.

#### Q4: Why shouldn't developers commit `.env` or SSH keys to Git?
**Model Answer:**
Committing secrets to Git exposes credentials in repository history permanently across every clone and fork. Even if a subsequent commit deletes the file, the key remains accessible in Git history. Secrets must be injected dynamically via environment variables or encrypted secrets managers like GitHub Actions Secrets.

---

## 18. Operational Deployment Checklist & Commands Cheatsheet

### 18.1 Pre-Flight, Deployment & Post-Flight Checklist
- [ ] **Pre-Flight:**
  - [ ] Inspect local changes: `git status`
  - [ ] Validate core assets: `index.html`, `style.css`, `script.js` exist
  - [ ] Ensure clean branch on `main`
- [ ] **Deployment Execution:**
  - [ ] Run automated script: `./deploy.sh`
  - [ ] Verify automatic backup created in `/var/www/seva_backups/`
  - [ ] Confirm file ownership is set to `www-data:www-data`
  - [ ] Confirm Nginx configuration test passed: `nginx -t`
- [ ] **Post-Flight Verification:**
  - [ ] HTTP status code returns `200 OK`: `curl -I http://localhost:81`
  - [ ] Website renders correctly in browser at `http://localhost:81`
  - [ ] Check Nginx error logs: `sudo tail -n 20 /var/log/nginx/error.log`
  - [ ] Push verified code to remote repository: `git push origin main`

### 18.2 Everyday DevOps Command Cheatsheet

```bash
# ------------------------------------------------------------------------------
# NAVIGATION & PROJECT OPERATIONS
# ------------------------------------------------------------------------------
cd ~/Desktop/Projects/seva-static-website  # Navigate to project
./deploy.sh                               # Execute automated deployment

# ------------------------------------------------------------------------------
# NGINX SERVICE MANAGEMENT
# ------------------------------------------------------------------------------
sudo nginx -t                             # Validate configuration syntax
sudo systemctl status nginx               # Inspect service health
sudo systemctl reload nginx               # Gracefully reload configuration
sudo systemctl restart nginx              # Hard restart service

# ------------------------------------------------------------------------------
# LOGGING & MONITORING
# ------------------------------------------------------------------------------
sudo tail -f /var/log/nginx/access.log    # Stream live HTTP access logs
sudo tail -f /var/log/nginx/error.log     # Stream live HTTP error logs
sudo journalctl -u nginx.service -n 50    # View recent systemd journal logs
sudo ss -ltnp | grep ':81'                # Check if Port 81 is listening

# ------------------------------------------------------------------------------
# SECURITY & PERMISSIONS RECOVERY
# ------------------------------------------------------------------------------
sudo chown -R www-data:www-data /var/www/seva
sudo find /var/www/seva -type d -exec chmod 755 {} +
sudo find /var/www/seva -type f -exec chmod 644 {} +

# ------------------------------------------------------------------------------
# DISASTER RECOVERY & ROLLBACK
# ------------------------------------------------------------------------------
ls -lt /var/www/seva_backups/             # List available backup snapshots
# Restore from backup:
# sudo tar -xzf /var/www/seva_backups/seva_<TIMESTAMP>.tar.gz -C /var/www/seva/
# sudo systemctl reload nginx
```

---
*SEVA DevOps Platform Master Handbook — Maintained by Hangsovoleak*
