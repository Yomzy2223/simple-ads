'use client';

import { useState, useRef, useEffect } from 'react';
import { Card, CardContent } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import { UserAvatar } from '@/app/_components/user-avatar';
import { Send, Paperclip, MoreVertical } from 'lucide-react';
import { formatRelativeTime } from '@/app/_lib/utils';
import {
  messages as dummyMessages,
  getMessagesByConversationId,
  getUserById,
  conversations as dummyConversations,
} from '@/app/_lib/dummy-data';
import { cn } from '@/lib/utils';
import { User } from '@/app/_lib/types';

// Define Conversation type locally if not exported, or import if available.
// Based on previous file, it was defined locally.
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

interface ChatWindowProps {
  conversation: Conversation;
  currentUser: User;
  onMessageSent?: () => void;
}

export function ChatWindow({ conversation, currentUser, onMessageSent }: ChatWindowProps) {
  const [newMessage, setNewMessage] = useState('');
  // Initialize messages state directly from the getter
  const [messages, setMessages] = useState(() => getMessagesByConversationId(conversation.id));
  const messagesEndRef = useRef<HTMLDivElement>(null);

  const getOtherUser = (conv: Conversation) => {
    return getUserById(conv.brandId);
  };

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  // Scroll to bottom on mount and when messages change
  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  const handleSendMessage = () => {
    if (!newMessage.trim()) return;

    const message = {
      id: `msg-${Date.now()}`,
      conversationId: conversation.id,
      senderId: currentUser.id,
      content: newMessage,
      createdAt: new Date().toISOString(),
      status: 'sent' as const,
    };

    dummyMessages.push(message);
    setMessages((prev) => [...prev, message]);

    // Update last message in conversation
    const conv = dummyConversations.find((c) => c.id === conversation.id);
    if (conv) {
      conv.lastMessage = {
        id: message.id,
        senderId: message.senderId,
        content: message.content,
        createdAt: message.createdAt,
        status: message.status,
      };
      conv.updatedAt = message.createdAt;
    }

    setNewMessage('');
    onMessageSent?.();
  };

  const handleKeyPress = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      handleSendMessage();
    }
  };

  const otherUser = getOtherUser(conversation);

  return (
    <Card className="col-span-8 flex flex-col h-full">
      {/* Chat Header */}
      <div className="p-4 border-b flex items-center justify-between">
        <div className="flex items-center gap-3">
          <UserAvatar user={otherUser!} size="md" />
          <div>
            <h3 className="font-semibold">{otherUser?.name}</h3>
            <p className="text-sm text-muted-foreground">
              {conversation.campaignTitle}
            </p>
          </div>
        </div>
        <Button variant="ghost" size="icon">
          <MoreVertical className="w-5 h-5" />
        </Button>
      </div>

      {/* Messages */}
      <CardContent className="flex-1 overflow-y-auto p-4 space-y-4">
        {messages.length === 0 ? (
          <div className="h-full flex items-center justify-center text-muted-foreground">
            <p>No messages yet. Start the conversation!</p>
          </div>
        ) : (
          <>
            {messages.map((message, index) => {
              const isOwnMessage = message.senderId === currentUser.id;
              const sender = getUserById(message.senderId);
              const showAvatar =
                index === 0 || messages[index - 1].senderId !== message.senderId;
              const showTimestamp =
                index === messages.length - 1 ||
                messages[index + 1].senderId !== message.senderId;

              return (
                <div
                  key={message.id}
                  className={cn('flex items-end gap-2', isOwnMessage && 'flex-row-reverse')}
                >
                  {showAvatar ? (
                    <UserAvatar user={sender!} size="sm" />
                  ) : (
                    <div className="w-8" />
                  )}
                  <div
                    className={cn(
                      'flex flex-col',
                      isOwnMessage ? 'items-end' : 'items-start'
                    )}
                  >
                    <div
                      className={cn(
                        'max-w-md px-4 py-2 rounded-2xl',
                        isOwnMessage
                          ? 'bg-primary text-primary-foreground'
                          : 'bg-muted'
                      )}
                    >
                      <p className="text-sm whitespace-pre-wrap wrap-break-words">
                        {message.content}
                      </p>
                    </div>
                    {showTimestamp && (
                      <span className="text-xs text-muted-foreground mt-1 px-2">
                        {formatRelativeTime(message.createdAt)}
                      </span>
                    )}
                  </div>
                </div>
              );
            })}
            <div ref={messagesEndRef} />
          </>
        )}
      </CardContent>

      {/* Message Input */}
      <div className="p-4 border-t">
        <div className="flex items-end gap-2">
          <Button variant="ghost" size="icon" className="shrink-0">
            <Paperclip className="w-5 h-5" />
          </Button>
          <div className="flex-1">
            <Input
              placeholder="Type a message..."
              value={newMessage}
              onChange={(e) => setNewMessage(e.target.value)}
              onKeyPress={handleKeyPress}
              className="resize-none"
            />
          </div>
          <Button
            onClick={handleSendMessage}
            disabled={!newMessage.trim()}
            className="shrink-0"
          >
            <Send className="w-4 h-4 mr-2" />
            Send
          </Button>
        </div>
      </div>
    </Card>
  );
}
