'use client';

import { useState, useEffect, useRef, useMemo } from 'react';
import { useAuth } from '@/app/_providers/auth-provider';
import { Card, CardContent } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { UserAvatar } from '@/app/_components/user-avatar';
import { SearchInput } from '@/app/_components/search-input';
import { Send, Paperclip, MoreVertical, Search } from 'lucide-react';
import { formatRelativeTime } from '@/app/_lib/utils';
import {
  conversations as dummyConversations,
  messages as dummyMessages,
  getConversationsByUserId,
  getMessagesByConversationId,
  getUserById,
} from '@/app/_lib/dummy-data';
import { cn } from '@/lib/utils';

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
  const [newMessage, setNewMessage] = useState('');
  const [searchQuery, setSearchQuery] = useState('');
  const messagesEndRef = useRef<HTMLDivElement>(null);

  // Derive conversations from user
  const conversations = useMemo(() => {
    if (!user) return [];
    return getConversationsByUserId(user.id, 'creator');
  }, [user]);

  // Update selected conversation when conversations change and none is selected
  if (conversations.length > 0 && !selectedConversation) {
    setSelectedConversation(conversations[0]);
  }

  // Derive messages from selected conversation
  const messages = useMemo(() => {
    if (!selectedConversation) return [];
    return getMessagesByConversationId(selectedConversation.id);
  }, [selectedConversation]);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  // Scroll to bottom when messages change
  useEffect(() => {
    if (messages.length > 0) {
      setTimeout(scrollToBottom, 100);
    }
  }, [messages]);

  const handleSendMessage = () => {
    if (!newMessage.trim() || !selectedConversation) return;

    const message = {
      id: `msg-${Date.now()}`,
      conversationId: selectedConversation.id,
      senderId: user!.id,
      content: newMessage,
      createdAt: new Date().toISOString(),
      status: 'sent' as const,
    };

    dummyMessages.push(message);

    // Update last message in conversation
    const conv = dummyConversations.find((c) => c.id === selectedConversation.id);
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

    // Force re-render by updating selected conversation
    setSelectedConversation({ ...selectedConversation });

    setNewMessage('');
    setTimeout(scrollToBottom, 100);
  };

  const handleKeyPress = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      handleSendMessage();
    }
  };

  const filteredConversations = conversations.filter((conv) => {
    const brand = getUserById(conv.brandId);
    const matchesSearch =
      brand?.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      conv.campaignTitle.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesSearch;
  });

  const getOtherUser = (conversation: any) => {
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
        <Card className="col-span-8 flex flex-col">
          {selectedConversation ? (
            <>
              {/* Chat Header */}
              <div className="p-4 border-b flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <UserAvatar user={getOtherUser(selectedConversation)!} size="md" />
                  <div>
                    <h3 className="font-semibold">{getOtherUser(selectedConversation)?.name}</h3>
                    <p className="text-sm text-muted-foreground">
                      {selectedConversation.campaignTitle}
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
                      const isOwnMessage = message.senderId === user.id;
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
                              <p className="text-sm whitespace-pre-wrap break-words">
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
                  <Button variant="ghost" size="icon" className="flex-shrink-0">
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
                    className="flex-shrink-0"
                  >
                    <Send className="w-4 h-4 mr-2" />
                    Send
                  </Button>
                </div>
              </div>
            </>
          ) : (
            <CardContent className="flex-1 flex items-center justify-center text-muted-foreground">
              <div className="text-center">
                <Search className="w-12 h-12 mx-auto mb-4 opacity-50" />
                <p>Select a conversation to start messaging</p>
              </div>
            </CardContent>
          )}
        </Card>
      </div>
    </div>
  );
}
