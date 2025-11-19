'use client';

import { useState, useEffect } from 'react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Trash2, Copy, BarChart2 } from 'lucide-react';
import toast from 'react-hot-toast';

export default function Dashboard() {
  const [links, setLinks] = useState([]);
  const [url, setUrl] = useState('');
  const [code, setCode] = useState('');
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    fetchLinks();
  }, []);

  const fetchLinks = async () => {
    try {
      const res = await fetch('/api/links');
      if (res.ok) {
        const data = await res.json();
        setLinks(data);
      }
    } catch (err) {
      console.error('Failed to fetch links', err);
      toast.error('Failed to load links');
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);

    try {
      const res = await fetch('/api/links', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ url, code: code || undefined }),
      });

      const data = await res.json();

      if (!res.ok) {
        throw new Error(data.error || 'Something went wrong');
      }

      toast.success('Link created successfully! 🎉');
      setUrl('');
      setCode('');
      fetchLinks();
    } catch (err) {
      toast.error(err.message || 'Failed to create link');
    } finally {
      setLoading(false);
    }
  };

  const handleDelete = async (codeToDelete) => {
    toast((t) => (
      <div className="flex flex-col gap-2">
        <p className="font-medium">Delete this link?</p>
        <div className="flex gap-2">
          <button
            onClick={() => {
              toast.dismiss(t.id);
              performDelete(codeToDelete);
            }}
            className="px-3 py-1 bg-red-600 text-white rounded-md text-sm hover:bg-red-700"
          >
            Delete
          </button>
          <button
            onClick={() => toast.dismiss(t.id)}
            className="px-3 py-1 bg-gray-200 text-gray-800 rounded-md text-sm hover:bg-gray-300"
          >
            Cancel
          </button>
        </div>
      </div>
    ), {
      duration: 5000,
    });
  };

  const performDelete = async (codeToDelete) => {
    try {
      const res = await fetch(`/api/links/${codeToDelete}`, {
        method: 'DELETE',
      });

      if (res.ok) {
        toast.success('Link deleted successfully');
        fetchLinks();
      } else {
        toast.error('Failed to delete link');
      }
    } catch (err) {
      console.error('Error deleting link', err);
      toast.error('Error deleting link');
    }
  };

  const copyToClipboard = (shortUrl) => {
    navigator.clipboard.writeText(shortUrl);
    toast.success('Copied to clipboard! 📋', {
      icon: '✓',
    });
  };

  return (
    <div className="space-y-8">
      <Card>
        <CardHeader>
          <CardTitle>Create a new link</CardTitle>
          <CardDescription>Enter a long URL to make it tiny.</CardDescription>
        </CardHeader>
        <CardContent>
          <form onSubmit={handleSubmit} className="flex flex-col gap-4 md:flex-row md:items-end">
            <div className="flex-1 space-y-2">
              <label htmlFor="url" className="text-sm font-medium">
                Destination URL
              </label>
              <Input
                id="url"
                placeholder="https://example.com/very/long/url"
                value={url}
                onChange={(e) => setUrl(e.target.value)}
                required
              />
            </div>
            <div className="w-full md:w-48 space-y-2">
              <label htmlFor="code" className="text-sm font-medium">
                Custom Code (Optional)
              </label>
              <Input
                id="code"
                placeholder="alias"
                value={code}
                onChange={(e) => setCode(e.target.value)}
                pattern="[A-Za-z0-9]{6,8}"
                title="6-8 alphanumeric characters"
              />
            </div>
            <Button className="bg-black text-white hover:bg-black/80" type="submit" disabled={loading}>
              {loading ? 'Creating...' : 'Shorten'}
            </Button>
          </form>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle>Your Links</CardTitle>
          <CardDescription>Manage your shortened URLs.</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="rounded-md border">
            <table className="w-full text-sm text-left">
              <thead className="bg-muted/50 text-muted-foreground">
                <tr>
                  <th className="p-4 font-medium">Short Link</th>
                  <th className="p-4 font-medium hidden md:table-cell">Original URL</th>
                  <th className="p-4 font-medium text-right">Clicks</th>
                  <th className="p-4 font-medium text-right">Actions</th>
                </tr>
              </thead>
              <tbody>
                {links.length === 0 ? (
                  <tr>
                    <td colSpan={4} className="p-4 text-center text-muted-foreground">
                      No links created yet.
                    </td>
                  </tr>
                ) : (
                  links.map((link) => {
                    const shortUrl = `${process.env.NEXT_PUBLIC_BASE_URL || window.location.origin}/${link.code}`;
                    return (
                      <tr key={link.id} className="border-t hover:bg-muted/50 transition-colors">
                        <td className="p-4 font-medium">
                          <div className="flex items-center gap-2">
                            <a href={`/${link.code}`} target="_blank" rel="noreferrer" className="text-primary hover:underline">
                              /{link.code}
                            </a>
                            <button onClick={() => copyToClipboard(shortUrl)} className="text-muted-foreground hover:text-foreground">
                              <Copy className="h-4 w-4" />
                            </button>
                          </div>
                        </td>
                        <td className="p-4 hidden md:table-cell max-w-xs truncate" title={link.original_url}>
                          {link.original_url}
                        </td>
                        <td className="p-4 text-right">{link.clicks}</td>
                        <td className="p-4 text-right">
                          <div className="flex justify-end gap-2">
                            <Button variant="ghost" size="icon" asChild>
                              <a href={`/code/${link.code}`}>
                                <BarChart2 className="h-4 w-4" />
                              </a>
                            </Button>
                            <Button variant="ghost" size="icon" className="text-destructive hover:text-destructive" onClick={() => handleDelete(link.code)}>
                              <Trash2 className="h-4 w-4" />
                            </Button>
                          </div>
                        </td>
                      </tr>
                    );
                  })
                )}
              </tbody>
            </table>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
