import { NextResponse } from 'next/server';
import pool from '@/lib/db';

export async function GET(request, { params }) {
    const { code } = await params;

    console.log('[REDIRECT] Attempting redirect for code:', code);

    try {
        const result = await pool.query('SELECT original_url FROM links WHERE code = $1', [code]);

        console.log('[REDIRECT] Query result:', result.rows);

        if (result.rows.length === 0) {
            console.log('[REDIRECT] Link not found for code:', code);
            return NextResponse.json({ error: 'Link not found' }, { status: 404 });
        }

        const originalUrl = result.rows[0].original_url;

        try {
            const updateResult = await pool.query(
                'UPDATE links SET clicks = clicks + 1, last_clicked_at = CURRENT_TIMESTAMP WHERE code = $1 RETURNING clicks',
                [code]
            );
            console.log('[REDIRECT] Click count updated to:', updateResult.rows[0]?.clicks);
        } catch (err) {
            console.error('[REDIRECT] Error updating stats:', err);
        }

        console.log('[REDIRECT] Redirecting to:', originalUrl);
        return NextResponse.redirect(originalUrl);
    } catch (error) {
        console.error('Error handling redirect:', error);
        return NextResponse.json({ error: 'Internal Server Error' }, { status: 500 });
    }
}
