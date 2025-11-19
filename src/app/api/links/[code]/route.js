import { NextResponse } from 'next/server';
import pool from '@/lib/db';

export async function GET(request, { params }) {
    const { code } = await params;

    try {
        const result = await pool.query('SELECT * FROM links WHERE code = $1', [code]);

        if (result.rows.length === 0) {
            return NextResponse.json({ error: 'Link not found' }, { status: 404 });
        }

        return NextResponse.json(result.rows[0]);
    } catch (error) {
        console.error('Error fetching link stats:', error);
        return NextResponse.json({ error: 'Internal Server Error' }, { status: 500 });
    }
}

export async function DELETE(request, { params }) {
    const { code } = await params;

    try {
        const result = await pool.query('DELETE FROM links WHERE code = $1 RETURNING id', [code]);

        if (result.rows.length === 0) {
            return NextResponse.json({ error: 'Link not found' }, { status: 404 });
        }

        return NextResponse.json({ message: 'Link deleted successfully' });
    } catch (error) {
        console.error('Error deleting link:', error);
        return NextResponse.json({ error: 'Internal Server Error' }, { status: 500 });
    }
}
