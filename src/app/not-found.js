import { Button } from '@/components/ui/button';
import { FileQuestion } from 'lucide-react';

export default function NotFound() {
    return (
        <div className="flex flex-col items-center justify-center min-h-[60vh] space-y-6 text-center">
            <div className="p-6 bg-muted rounded-full">
                <FileQuestion className="h-12 w-12 text-muted-foreground" />
            </div>
            <h2 className="text-3xl font-bold tracking-tight">Page Not Found</h2>
            <p className="text-muted-foreground max-w-md">
                The link or page you are looking for does not exist. It might have been deleted or the URL is incorrect.
            </p>
            <Button asChild size="lg">
                <a href="/">Return Home</a>
            </Button>
        </div>
    );
}
