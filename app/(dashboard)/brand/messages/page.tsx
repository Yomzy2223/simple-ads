'use client';

import { Card, CardContent } from '@/components/ui/card';
import { EmptyState } from '@/app/_components/empty-state';
import { MessageSquare } from 'lucide-react';

export default function BrandMessagesPage() {
  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold">Messages</h1>
        <p className="text-muted-foreground mt-1">Communicate with creators in real-time</p>
      </div>

      <Card>
        <CardContent className="p-12">
          <EmptyState
            icon={MessageSquare}
            title="Real-time messaging"
            description="Chat with creators, share files, and collaborate on campaigns in real-time."
          />
        </CardContent>
      </Card>
    </div>
  );
}
