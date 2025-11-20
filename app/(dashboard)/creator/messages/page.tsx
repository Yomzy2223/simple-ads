'use client';

import { useState, useMemo } from 'react';
import { useAuth } from '@/app/_providers/auth-provider';
import { Card, CardContent } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { UserAvatar } from '@/app/_components/user-avatar';
import { SearchInput } from '@/app/_components/search-input';
import { Search } from 'lucide-react';
import { formatRelativeTime } from '@/app/_lib/utils';
import {
  getConversationsByUserId,
  getUserById,
} from '@/app/_lib/dummy-data';
import { cn } from '@/lib/utils';
import { ChatWindow } from './_components/chat-window';

type Conversation = {
  id: string;
  brandId: string;
  creatorId: string;
  campaignId: string;
  campaignTitle: string;
  lastMessage?: {
    id: string;
    senderId: string;
    content: string;
    createdAt: string;
    status: string;
  };
  unreadCount: number;
  updatedAt: string;
};

export default function CreatorMessagesPage() {
  const { user } = useAuth();
  const [selectedConversation, setSelectedConversation] = useState<Conversation | null>(null);
  const [searchQuery, setSearchQuery] = useState('');
  
  // Force update to refresh conversation list when message is sent
  const [updateTrigger, setUpdateTrigger] = useState(0);

  // Derive conversations from user
  const conversations = useMemo(() => {
    if (!user) return [];
    return getConversationsByUserId(user.id, 'creator');
    // Add updateTrigger to dependency array to refresh list
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [user, updateTrigger]);

  // Update selected conversation when conversations change and none is selected
  if (conversations.length > 0 && !selectedConversation) {
    setSelectedConversation(conversations[0]);
  }

  const filteredConversations = conversations.filter((conv) => {
    const brand = getUserById(conv.brandId);
    const matchesSearch =
      brand?.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      conv.campaignTitle.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesSearch;
  });

  const getOtherUser = (conversation: Conversation) => {
    return getUserById(conversation.brandId);
  };

  if (!user) return null;

  return (
    <div className="h-[calc(100vh-8rem)]">
      <div className="mb-6">
        <h1 className="text-3xl font-bold">Messages</h1>
        <p className="text-muted-foreground mt-1">Chat with brands about your campaigns</p>
      </div>

      <div className="grid grid-cols-12 gap-6 h-[calc(100%-5rem)]">
        {/* Conversations List */}
        <Card className="col-span-4 flex flex-col">
          <div className="p-4 border-b">
            <SearchInput
              onSearch={setSearchQuery}
              placeholder="Search conversations..."
            />
          </div>
          <CardContent className="p-0 flex-1 overflow-y-auto">
            {filteredConversations.length === 0 ? (
              <div className="p-8 text-center text-muted-foreground">
                <p>No conversations yet</p>
              </div>
            ) : (
              <div className="divide-y">
                {filteredConversations.map((conversation) => {
                  const otherUser = getOtherUser(conversation);
                  const isSelected = selectedConversation?.id === conversation.id;
                  const isUnread = conversation.unreadCount > 0;

                  return (
                    <button
                      key={conversation.id}
                      onClick={() => setSelectedConversation(conversation)}
                      className={cn(
                        'w-full p-4 text-left hover:bg-muted/50 transition-colors',
                        isSelected && 'bg-muted'
                      )}
                    >
                      <div className="flex items-start gap-3">
                        <UserAvatar user={otherUser!} size="md" />
                        <div className="flex-1 min-w-0">
                          <div className="flex items-center justify-between mb-1">
                            <h4 className={cn('font-medium truncate', isUnread && 'font-bold')}>
                              {otherUser?.name}
                            </h4>
                            <span className="text-xs text-muted-foreground ml-2 flex-shrink-0">
                              {formatRelativeTime(conversation.updatedAt)}
                            </span>
                          </div>
                          <p className="text-sm text-muted-foreground truncate mb-1">
                            {conversation.campaignTitle}
                          </p>
                          <div className="flex items-center justify-between">
                            <p
                              className={cn(
                                'text-sm truncate',
                                isUnread ? 'font-medium text-foreground' : 'text-muted-foreground'
                              )}
                            >
                              {conversation.lastMessage?.content}
                            </p>
                            {isUnread && (
                              <Badge variant="default" className="ml-2 flex-shrink-0">
                                {conversation.unreadCount}
                              </Badge>
                            )}
                          </div>
                        </div>
                      </div>
                    </button>
                  );
                })}
              </div>
            )}
          </CardContent>
        </Card>

        {/* Chat Area */}
        {selectedConversation ? (
          <ChatWindow
            key={selectedConversation.id}
            conversation={selectedConversation}
            currentUser={user}
            onMessageSent={() => setUpdateTrigger((prev) => prev + 1)}
          />
        ) : (
          <Card className="col-span-8 flex flex-col h-full">
            <CardContent className="flex-1 flex items-center justify-center text-muted-foreground">
              <div className="text-center">
                <Search className="w-12 h-12 mx-auto mb-4 opacity-50" />
                <p>Select a conversation to start messaging</p>
              </div>
            </CardContent>
          </Card>
        )}
      </div>
    </div>
  );
}
