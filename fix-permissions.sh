#!/bin/bash

# Script to fix .next directory permissions
# This script requires sudo access

echo "Fixing .next directory permissions..."
echo "You may be prompted for your password."

# Change ownership of all root-owned files in .next to current user
sudo find .next -user root -exec chown $(whoami):staff {} \;

echo "Permissions fixed! You can now run 'pnpm run dev' again."

