#!/bin/bash
# Configuration variables
PROJECT_DIR="$HOME/Desktop/Projects/seva-static-website"
WEB_ROOT="/var/www/seva"
BACKUP_DIR="/var/www/seva_backups"
TIMESTAMP=$(date +%Y%m%d_%H%M%S)

echo "Starting SEVA website deployment with backup..."

# 1. Create backup directory if it doesn't exist
sudo mkdir -p "$BACKUP_DIR"

# 2. Back up current deployment if it exists and is not empty
if [ -d "$WEB_ROOT" ] && [ "$(ls -A "$WEB_ROOT")" ]; then
    echo "Backing up current release to $BACKUP_DIR/seva_$TIMESTAMP.tar.gz..."
    sudo tar -czf "$BACKUP_DIR/seva_$TIMESTAMP.tar.gz" -C "$WEB_ROOT" .
    echo "Backup created successfully."
fi

# 3. Copy new project files securely to the web root
echo "Deploying new files to $WEB_ROOT..."
sudo cp -a "$PROJECT_DIR/." "$WEB_ROOT/"

# 4. Set secure permissions
sudo find "$WEB_ROOT" -type d -exec chmod 755 {} \;
sudo find "$WEB_ROOT" -type f -exec chmod 644 {} \;
sudo chown -R www-data:www-data "$WEB_ROOT"

# 5. Reload Nginx
sudo systemctl reload nginx
echo "Nginx reloaded successfully!"
echo "Deployment complete!"

# Test deployment health via curl
HTTP_STATUS=$(curl -o /dev/null -s -w "%{http_code}\n" http://localhost:81)
if [ "$HTTP_STATUS" -eq 200 ]; then
    echo "Health check passed: Website is returning HTTP 200 OK"
else
    echo "Health check failed: Received HTTP status $HTTP_STATUS"
    exit 1
fi

LOG_FILE="/var/www/seva_backups/deployment.log"
echo "[$(date '+%Y-%m-%d %H:%M:%S')] Deployment completed successfully." >> "$LOG_FILE"
