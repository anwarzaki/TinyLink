import { NextResponse } from 'next/server';
import pool from '@/lib/db';

export async function GET() {
    try {
        // Optional: Check DB connection
        await pool.query('SELECT 1');
        return NextResponse.json({ ok: true, version: '1.0', db: 'connected' });
    } catch (error) {
        console.error('Healthcheck failed:', error);
        return NextResponse.json({ ok: false, version: '1.0', db: 'disconnected' }, { status: 500 });
    }
}
