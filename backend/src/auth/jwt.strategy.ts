/**
 * ember/backend/src/auth/jwt.strategy.ts
 *
 * Changes vs original:
 *  - Extracts JWT from the Authorization header (existing behaviour)
 *    AND from the ?token= query parameter (needed for EventSource / SSE,
 *    because the browser EventSource API doesn't support custom headers).
 */

import { Injectable } from '@nestjs/common';
import { PassportStrategy } from '@nestjs/passport';
import { ExtractJwt, Strategy } from 'passport-jwt';
import { Request } from 'express';

function extractFromHeaderOrQuery(req: Request): string | null {
  // 1. Standard Bearer header
  const authHeader = req.headers?.authorization;
  if (authHeader?.startsWith('Bearer ')) {
    return authHeader.slice(7);
  }
  // 2. Query parameter (EventSource / SSE)
  const token = req.query?.token;
  if (typeof token === 'string' && token.length > 0) {
    return token;
  }
  return null;
}

@Injectable()
export class JwtStrategy extends PassportStrategy(Strategy) {
  constructor() {
    super({
      jwtFromRequest: ExtractJwt.fromExtractors([extractFromHeaderOrQuery]),
      ignoreExpiration: false,
      secretOrKey: process.env.JWT_SECRET || 'ember-secret',
    });
  }

  async validate(payload: {
    sub: string;
    email: string;
    role: string;
    restaurantId?: string;
  }) {
    return {
      id:           payload.sub,
      email:        payload.email,
      role:         payload.role,
      restaurantId: payload.restaurantId,
    };
  }
}