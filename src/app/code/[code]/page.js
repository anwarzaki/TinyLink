'use client';

import { useState, useEffect } from 'react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { ArrowLeft, Calendar, MousePointer, Clock } from 'lucide-react';
import { useParams } from 'next/navigation';

export default function StatsPage() {
    const params = useParams();
    const { code } = params;
    const [link, setLink] = useState(null);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState('');

    useEffect(() => {
        if (code) {
            fetchStats();
        }
    }, [code]);

    const fetchStats = async () => {
        try {
            const res = await fetch(`/api/links/${code}`);
            if (res.ok) {
                const data = await res.json();
                setLink(data);
            } else {
                setError('Link not found');
            }
        } catch (err) {
            setError('Failed to fetch stats');
        } finally {
            setLoading(false);
        }
    };

    if (loading) {
        return <div className="flex justify-center p-8">Loading stats...</div>;
    }

    if (error) {
        return (
            <div className="flex flex-col items-center justify-center p-8 space-y-4">
                <h2 className="text-2xl font-bold text-destructive">Error</h2>
                <p>{error}</p>
                <Button asChild variant="outline">
                    <a href="/">
                        <ArrowLeft className="mr-2 h-4 w-4" /> Back to Dashboard
                    </a>
                </Button>
            </div>
        );
    }

    return (
        <div className="space-y-8">
            <div className="flex items-center gap-4">
                <Button asChild variant="ghost" size="icon">
                    <a href="/">
                        <ArrowLeft className="h-4 w-4" />
                    </a>
                </Button>
                <h2 className="text-2xl font-bold tracking-tight">Link Statistics</h2>
            </div>

            <Card>
                <CardHeader>
                    <CardTitle className="text-3xl text-primary">/{link.code}</CardTitle>
                    <CardDescription className="break-all">{link.original_url}</CardDescription>
                </CardHeader>
                <CardContent>
                    <div className="grid gap-4 md:grid-cols-3">
                        <div className="flex flex-col items-center justify-center p-6 bg-muted/50 rounded-lg">
                            <MousePointer className="h-8 w-8 mb-2 text-primary" />
                            <span className="text-2xl font-bold">{link.clicks}</span>
                            <span className="text-sm text-muted-foreground">Total Clicks</span>
                        </div>
                        <div className="flex flex-col items-center justify-center p-6 bg-muted/50 rounded-lg">
                            <Calendar className="h-8 w-8 mb-2 text-primary" />
                            <span className="text-sm font-medium">
                                {new Date(link.created_at).toLocaleDateString()}
                            </span>
                            <span className="text-sm text-muted-foreground">Created</span>
                        </div>
                        <div className="flex flex-col items-center justify-center p-6 bg-muted/50 rounded-lg">
                            <Clock className="h-8 w-8 mb-2 text-primary" />
                            <span className="text-sm font-medium">
                                {link.last_clicked_at
                                    ? new Date(link.last_clicked_at).toLocaleString()
                                    : 'Never'}
                            </span>
                            <span className="text-sm text-muted-foreground">Last Clicked</span>
                        </div>
                    </div>
                </CardContent>
            </Card>
        </div>
    );
}
