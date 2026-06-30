#!/usr/bin/env bash
# Ember – Start both servers concurrently
# Usage: ./start.sh

set -e

echo "🔥 Starting Ember..."

# Backend
echo "→ Starting NestJS backend on port 3001..."
(cd backend && npm run start:dev &)

# Frontend
echo "→ Starting Next.js frontend on port 3000..."
(cd frontend && npm run dev)
