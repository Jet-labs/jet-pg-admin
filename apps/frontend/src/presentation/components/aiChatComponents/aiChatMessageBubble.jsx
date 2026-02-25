import React from "react";
import { FaRobot, FaUser } from "react-icons/fa";
import { UserAvatar } from "../ui/userAvatar";
import PropTypes from "prop-types";
import { AIChatRenderMessage } from "./aiChatRenderMessage";

// Message component for better rendering
export const AIChatMessageBubble = React.memo(({ message, sendApproval, isTyping = false }) => {
    AIChatMessageBubble.propTypes = {
        message: PropTypes.object.isRequired,
        isTyping: PropTypes.bool,
        sendApproval: PropTypes.func.isRequired,
      };
    const isUser = message.type === 'user';

    return (
        <div className={`flex gap-3 mb-4 animate-in fade-in zoom-in duration-300 ${isUser ? 'justify-end' : 'justify-start'}`}>
            {!isUser && (
                <Avatar
                    size={36}
                    style={{
                        backgroundColor: 'var(--color-primary)',
                        borderRadius: '8px',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        flexShrink: 0
                    }}
                    icon={<FaRobot size={14} />}
                />
            )}

            <div className={`max-w-[80%] ${isUser ? 'order-first' : ''}`}>
                <div
                    className={`
                        px-4 py-3 text-sm leading-relaxed
                        ${isUser
                        ? 'bg-primary text-primary-foreground'
                            : 'bg-surface-50 text-foreground border border-border'
                        }
                    `}
                    style={{ borderRadius: '8px' }}
                >
                    {isTyping ? (
                        <div className="flex items-center gap-1">
                            <div className="flex gap-1">
                                <div className="w-2 h-2 bg-surface-400 rounded-full animate-bounce" style={{ animationDelay: '0ms' }}></div>
                                <div className="w-2 h-2 bg-surface-400 rounded-full animate-bounce" style={{ animationDelay: '150ms' }}></div>
                                <div className="w-2 h-2 bg-surface-400 rounded-full animate-bounce" style={{ animationDelay: '300ms' }}></div>
                            </div>
                            <span className="ml-2 text-xs text-muted-foreground">AI is typing...</span>
                        </div>
                    ) : (
                        <AIChatRenderMessage message={message} key={message.timestamp} sendApproval={sendApproval} />
                    )}
                </div>
                <div className={`text-xs text-gray-400 mt-1.5 ${isUser ? 'text-right' : 'text-left'}`}>
                    {new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                </div>
            </div>

            {isUser && (
                <Avatar
                    size={36}
                    style={{
                        backgroundColor: '#374151',
                        borderRadius: '8px',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        flexShrink: 0
                    }}
                    icon={<FaUser size={14} />}
                />
            )}
        </div>
    );
});

AIChatMessageBubble.displayName = 'AIChatMessageBubble';
