import { NextResponse } from 'next/server';
import pool from '@/lib/db';
import { generateRandomCode } from '@/lib/utils';

export async function GET() {
    try {
        const result = await pool.query('SELECT * FROM links ORDER BY created_at DESC');
        return NextResponse.json(result.rows);
    } catch (error) {
        console.error('Error fetching links:', error);
        return NextResponse.json({ error: 'Internal Server Error' }, { status: 500 });
    }
}

export async function POST(request) {
    try {
        const body = await request.json();
        let { url, code } = body;

        if (!url) {
            return NextResponse.json({ error: 'URL is required' }, { status: 400 });
        }

        // Basic URL validation
        try {
            new URL(url);
        } catch (e) {
            return NextResponse.json({ error: 'Invalid URL format' }, { status: 400 });
        }

        if (code) {
            // Validate custom code
            if (!/^[A-Za-z0-9]{6,8}$/.test(code)) {
                return NextResponse.json({ error: 'Code must be 6-8 alphanumeric characters' }, { status: 400 });
            }

            // Check uniqueness
            const existing = await pool.query('SELECT id FROM links WHERE code = $1', [code]);
            if (existing.rows.length > 0) {
                return NextResponse.json({ error: 'Code already exists' }, { status: 409 });
            }
        } else {
            // Generate unique code
            let isUnique = false;
            while (!isUnique) {
                code = generateRandomCode();
                const existing = await pool.query('SELECT id FROM links WHERE code = $1', [code]);
                if (existing.rows.length === 0) {
                    isUnique = true;
                }
            }
        }

        const result = await pool.query(
            'INSERT INTO links (code, original_url) VALUES ($1, $2) RETURNING *',
            [code, url]
        );

        return NextResponse.json(result.rows[0], { status: 201 });
    } catch (error) {
        console.error('Error creating link:', error);
        return NextResponse.json({ error: 'Internal Server Error' }, { status: 500 });
    }
}
