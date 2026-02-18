import React, { useCallback, useEffect, useRef, useState } from "react";
import { FaMagic, FaUser, FaRobot, FaCode, FaImage } from "react-icons/fa";
import { Drawer } from "../ui/drawer";
import { Button } from "../ui/button";
import Select from "../ui/select";
import { Input } from "../ui/input";
import { UserAvatar } from "../ui/userAvatar";
import { Text } from "../ui/typography";
import { Space } from "../ui/space";
import { Badge } from "../ui/badge";
import { Spinner } from "../ui/spinner";
import { useMutation } from "@tanstack/react-query";
import { IoClose, IoSend, } from "react-icons/io5";
import { useParams } from "react-router-dom";
import logo from "../../../assets/logo.png";
import { CONSTANTS } from "../../../constants";
import { sendUserMessageToAIAPI } from "../../../data/apis/ai";
import { displayError } from "../../../utils/notification";
import { AIChatMessageBubble } from "./aiChatMessageBubble";

const { Text, Title, Paragraph } = Typography;
const { TextArea } = Input;

export const AIChatButton = () => {
    const { tenantID } = useParams();
    const [isAIChatOpen, setIsAIChatOpen] = useState(false);
    const [messages, setMessages] = useState([]);
    const [input, setInput] = useState("");
    const [isTyping, setIsTyping] = useState(false);
    const [selectedMode, setSelectedMode] = useState('chat');
    const messagesEndRef = useRef(null);
    const inputRef = useRef(null);

    const modes = [
        { id: 'chat', label: 'General Chat', icon: FaRobot, color: 'text-blue-600', description: 'General conversation and questions' },
        { id: 'query_assist', label: 'Query Assist', icon: FaCode, color: 'text-purple-600', description: 'Get assistance for query creation' },
        { id: 'analysis', label: 'Data Analysis', icon: FaImage, color: 'text-orange-600', description: 'Data interpretation and insights' }
    ];

    const { isPending: isSendingUserMessage, mutate: sendUserMessage } = useMutation({
        mutationFn: (input) => {
            return sendUserMessageToAIAPI({
                input,
                tenantID,
            });
        },
        retry: false,
        onSuccess: (chatRoomID) => {
            console.log("chat room id", chatRoomID);
            setMessages((prev) => [
                ...prev,
                {
                    type: 'bot',
                    text: chatRoomID,
                    timestamp: new Date(),
                    mode: selectedMode
                }
            ]);
            setInput("");
        },
        onError: (error) => {
            displayError(error);
        },
    });

    useEffect(() => {
        messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
    }, [messages, isTyping]);

    // Ant Design Drawer handles focus management automatically, but we can ensure input focus when verified open
    useEffect(() => {
        if (isAIChatOpen && inputRef.current) {
            // setTimeout to allow drawer animation to clear or just ensure DOM is ready
            setTimeout(() => inputRef.current.focus(), 100);
        }
    }, [isAIChatOpen]);

    const _handleOpenAIChat = () => {
        setIsAIChatOpen(true);
    };

    const _handleCloseAIChat = () => {
        setIsAIChatOpen(false);
        setIsTyping(false);
    };

    const handleModeSelect = (modeId) => {
        const mode = modes.find(m => m.id === modeId);
        setSelectedMode(modeId);

        // Add system message about mode change
        const modeChangeMessage = {
            type: "system",
            text: `Switched to ${mode.label} mode. ${mode.description}`,
            timestamp: new Date(),
            mode: mode.id
        };
        setMessages((prev) => [...prev, modeChangeMessage]);
    };

    const _handleSendUserMessage = useCallback(() => {
        setMessages((prev) => [...prev, { type: 'user', text: input.trim(), timestamp: new Date(), mode: selectedMode }]);
        sendUserMessage(input.trim());
    }, [input, sendUserMessage, selectedMode, setMessages]);

    const handleKeyPress = useCallback((e) => {
        if (e.key === 'Enter' && !e.shiftKey) {
            e.preventDefault();
            _handleSendUserMessage();
        }
    }, [_handleSendUserMessage]);

    const isInputDisabled = isSendingUserMessage || isTyping;
    const selectedModeData = modes.find(mode => mode.id === selectedMode);

    return (
        <>
            <Drawer
                title={
                    <div className="flex items-center gap-3">
                        <Space align="center" size="small">
                            <Avatar size="small" src={logo} />
                            <Title level={5} style={{ margin: 0 }}>{`${CONSTANTS.APP_NAME} AI Assistant`}</Title>
                            <div className="flex items-center gap-2 ml-3">
                                <selectedModeData.icon className={`text-sm ${selectedModeData.color}`} />
                                <Tag color="default" style={{ borderRadius: '8px' }}>
                                    {selectedModeData.label}
                                </Tag>
                            </div>
                            {isTyping && (
                                <Tag color="success" icon={<Spin size="small" />} className="ml-2">
                                    Active
                                </Tag>
                            )}
                        </Space>
                    </div>
                }
                placement="right"
                onClose={_handleCloseAIChat}
                open={isAIChatOpen}
                width={800} // Set a reasonable width or "100%" if preferred full screen
                maskClosable={true}
                destroyOnClose
                styles={{
                    body: { padding: 0, display: 'flex', flexDirection: 'column', height: '100%' }
                }}
            >
                <div className="flex flex-col h-full bg-[#fafafa]">
                    {/* Messages Area */}
                    <div className="flex-1 overflow-y-auto px-4 py-6">
                        <div className="max-w-4xl mx-auto">
                            <>
                                {messages.map((msg, index) => (
                                    <div key={index}>
                                        {msg.type === 'system' ? (
                                            <div className="flex justify-center my-4">
                                                <div className="bg-blue-50 text-blue-700 px-3 py-1.5 text-xs font-medium border border-blue-100" style={{ borderRadius: '8px' }}>
                                                    {msg.text}
                                                </div>
                                            </div>
                                        ) : (
                                            <AIChatMessageBubble message={msg} />
                                        )}
                                    </div>
                                ))}

                                {isSendingUserMessage && (
                                    <AIChatMessageBubble
                                        message={{ type: 'bot', text: '', mode: selectedMode }}
                                        isTyping={true}
                                        key={messages.length}

                                    />
                                )}
                            </>
                            <div ref={messagesEndRef} />
                        </div>
                    </div>

                    {/* Enhanced Input Area */}
                    <div className="p-4 bg-white border-t border-gray-200">
                        <div className="max-w-4xl mx-auto">
                            {/* Mode Selection and Settings Bar */}
                            <div className="mb-3 flex items-center justify-end gap-3">
                                <Select
                                    value={selectedMode}
                                    onChange={handleModeSelect}
                                    disabled={isInputDisabled}
                                    style={{ width: 180 }}
                                    options={modes.map((mode) => ({
                                        value: mode.id,
                                        label: (
                                            <Space>
                                                <mode.icon style={{ color: mode.color }} />
                                                {mode.label}
                                            </Space>
                                        ),
                                    }))}
                                />
                            </div>

                            {/* Main Input Container */}
                            <div style={{ borderRadius: '8px' }} className="relative flex flex-row items-center justify-between gap-2 bg-white border border-gray-200 hover:border-gray-300 transition-colors p-2">
                                <TextArea
                                    ref={inputRef}
                                    value={input}
                                    onChange={(e) => setInput(e.target.value)}
                                    onKeyDown={handleKeyPress}
                                    placeholder={
                                        isInputDisabled
                                            ? "Setting up chat..."
                                            : `Ask about ${selectedModeData.label.toLowerCase()}...`
                                    }
                                    disabled={isInputDisabled}
                                    autoSize={{ minRows: 1, maxRows: 5 }}
                                    variant="borderless"
                                    style={{ padding: '8px 12px', resize: 'none' }}
                                />

                                {/* Send Button */}
                                <Button
                                    type="primary"
                                    onClick={_handleSendUserMessage}
                                    disabled={!input.trim() || isInputDisabled}
                                    icon={isTyping ? <Spin size="small" /> : <IoSend size={14} />}
                                    className="flex-shrink-0"
                                    style={{ height: '36px', width: '36px', display: 'flex', alignItems: 'center', justifyContent: 'center', padding: 0 }}
                                />
                            </div>

                            {/* Help Text and Mode Indicator */}
                            <div className="text-xs text-gray-500 text-center mt-2 space-y-1">
                                <div className="flex items-center justify-center gap-4">
                                    <span>Press Enter to send, Shift + Enter for new line</span>
                                    {selectedMode !== 'chat' && (
                                        <span className={`font-medium ${selectedModeData.color}`}>
                                            {selectedModeData.label} mode active
                                        </span>
                                    )}
                                </div>
                            </div>

                            {/* Mode-specific hints */}
                            {selectedMode !== 'chat' && (
                                <div className="text-xs text-gray-400 text-center mt-1">
                                    {selectedMode === 'creative' && "Perfect for stories, poems, and creative content"}
                                    {selectedMode === 'code' && "Optimized for programming help and code review"}
                                    {selectedMode === 'analysis' && "Upload data files for analysis and insights"}
                                </div>
                            )}
                        </div>
                    </div>
                </div>
            </Drawer>

            {/* Enhanced Trigger Button */}
            <Button
                onClick={_handleOpenAIChat}
                type="button"
                variant="default"
                style={{ zIndex: 1000 }}
                className="absolute bottom-4 right-4 group overflow-hidden bg-gradient-to-r from-primary via-purple-600 to-primary hover:from-primary-dark hover:via-purple-700 hover:to-primary-dark shadow-lg hover:shadow-xl transform hover:scale-105"
                startIcon={<FaMagic className="text-sm group-hover:animate-pulse relative z-10" />}
            >
                <span className="relative z-10">Ask AI Assistant</span>
            </Button>
        </>
    );
};