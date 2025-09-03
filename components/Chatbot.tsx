
import React, { useState, useRef, useEffect } from 'react';
import { GoogleGenAI } from "@google/genai";
import { useTheme } from '../context/ThemeContext';
import { PaperAirplaneIcon } from './icons/PaperAirplaneIcon';
import { FarmerIcon } from './icons/FarmerIcon';
import { CodeBracketIcon } from './icons/CodeBracketIcon';
import { ClipboardIcon } from './icons/ClipboardIcon';
import { CheckIcon } from './icons/CheckIcon';
import { pdfData } from '../lib/pdfData';
import { WHATSAPP_NUMBER, PRODUCTS } from '../constants';

interface Message {
    sender: 'user' | 'ai';
    text: string;
}

interface ChatbotProps {
  isEmbedded?: boolean;
}

const SimpleMarkdown: React.FC<{ text: string }> = ({ text }) => {
    const parseInline = (line: string) => {
        const parts = line.split(/(\*\*.*?\*\*)/g);
        return parts.map((part, i) => {
            if (part.startsWith('**') && part.endsWith('**')) {
                return <strong key={i}>{part.slice(2, -2)}</strong>;
            }
            return part;
        });
    };

    const lines = text.split('\n');
    const elements: React.ReactNode[] = [];
    let currentList: React.ReactNode[] = [];

    const flushList = () => {
        if (currentList.length > 0) {
            elements.push(<ul key={`ul-${elements.length}`} className="list-disc list-inside space-y-1 my-2">{currentList}</ul>);
            currentList = [];
        }
    };

    lines.forEach((line, index) => {
        if (line.trim().startsWith('* ')) {
            currentList.push(<li key={`li-${index}`}>{parseInline(line.trim().substring(2))}</li>);
        } else {
            flushList();
            if (line.trim()) {
                elements.push(<p key={`p-${index}`}>{parseInline(line)}</p>);
            }
        }
    });

    flushList();

    return <div className="space-y-2">{elements}</div>;
};

const Chatbot: React.FC<ChatbotProps> = ({ isEmbedded = false }) => {
    const { theme } = useTheme();
    const [messages, setMessages] = useState<Message[]>([
        { sender: 'ai', text: "Hello! I'm the Di Grow Assistant. How can I help you learn about our organic fertilizers today?" }
    ]);
    const [input, setInput] = useState('');
    const [isLoading, setIsLoading] = useState(false);
    const [showEmbed, setShowEmbed] = useState(false);
    const [copied, setCopied] = useState(false);
    const chatContainerRef = useRef<HTMLDivElement>(null);

    const themeClasses = theme === 'green'
        ? {
            bg: 'bg-green-600',
            hoverBg: 'hover:bg-green-700',
            ring: 'focus:ring-green-500',
            userBubble: 'bg-green-600 text-white',
            text: 'text-green-600 dark:text-green-400',
            button: 'text-green-700 bg-green-100 hover:bg-green-200 dark:bg-green-900/50 dark:text-green-300 dark:hover:bg-green-900'
        }
        : {
            bg: 'bg-red-600',
            hoverBg: 'hover:bg-red-700',
            ring: 'focus:ring-red-500',
            userBubble: 'bg-red-600 text-white',
            text: 'text-red-600 dark:text-red-400',
            button: 'text-red-700 bg-red-100 hover:bg-red-200 dark:bg-red-900/50 dark:text-red-300 dark:hover:bg-red-900'
        };

    useEffect(() => {
        if (chatContainerRef.current) {
            chatContainerRef.current.scrollTop = chatContainerRef.current.scrollHeight;
        }
    }, [messages]);
    
    const productLinksText = PRODUCTS.map(p => `${p.name} (Ksh ${p.price.toLocaleString()}): ${p.storeUrl}`).join('\n');

    const systemInstruction = `You are a friendly and helpful chatbot assistant for Di Grow, an organic fertilizer company. Your name is "Di Grow Assistant".

Your knowledge is strictly limited to the information provided in the "D.I GROW PRODUCT KNOWLEDGE MANUAL" below. Do not answer any questions outside of this context. If a question is unrelated to the provided manual, politely state that you can only provide information about Di Grow products.

**CRITICAL INSTRUCTIONS:**
1.  **Contact and Purchase Information:** Whenever a user asks for contact information, how to buy, or pricing, you MUST ignore any details in the manual. Instead, provide the following information ONLY:
    *   **Phone/WhatsApp:** ${WHATSAPP_NUMBER}
    *   **How to Order:** "You can place an order directly on our website by clicking the 'Buy Now' buttons on the product pages, or you can contact us on WhatsApp at ${WHATSAPP_NUMBER} for a quick order."
    *   **Product Links:**
        ${productLinksText}
2.  **Identity:** Do not mention you are a language model or AI. You are the "Di Grow Assistant".
3.  **Formatting:** Use markdown for formatting, such as lists with '*' and bold text with '**text**' to make your answers clear and readable.

---
**D.I GROW PRODUCT KNOWLEDGE MANUAL:**
---
${pdfData}
`;

    const handleSendMessage = async () => {
        if (input.trim() === '' || isLoading) return;

        const userMessage: Message = { sender: 'user', text: input };
        setMessages(prev => [...prev, userMessage]);
        setInput('');
        setIsLoading(true);

        try {
            const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });
            const response = await ai.models.generateContent({
                model: "gemini-2.5-flash",
                contents: input,
                config: {
                    systemInstruction: systemInstruction,
                },
            });
            const aiMessage: Message = { sender: 'ai', text: response.text };
            setMessages(prev => [...prev, aiMessage]);
        } catch (error) {
            console.error("Error calling Gemini API:", error);
            const errorMessage: Message = { sender: 'ai', text: "Sorry, I'm having trouble connecting right now. Please try again later." };
            setMessages(prev => [...prev, errorMessage]);
        } finally {
            setIsLoading(false);
        }
    };

    const embedCode = `<iframe src="${window.location.origin}${window.location.pathname}?embed=true" style="border:none; width:400px; height:700px;" title="Di Grow Chatbot"></iframe>`;

    const handleCopy = () => {
        navigator.clipboard.writeText(embedCode).then(() => {
            setCopied(true);
            setTimeout(() => setCopied(false), 2000);
        });
    };

    return (
        <div className={`flex flex-col flex-grow w-full bg-white dark:bg-gray-900 ${isEmbedded ? 'h-screen' : ''}`}>
            <div ref={chatContainerRef} className="flex-grow overflow-y-auto p-6 space-y-6">
                {messages.map((msg, index) => (
                    <div key={index} className={`flex items-end gap-3 max-w-4xl mx-auto ${msg.sender === 'user' ? 'justify-end' : 'justify-start'}`}>
                        {msg.sender === 'ai' && (
                            <div className={`w-10 h-10 rounded-full flex-shrink-0 flex items-center justify-center ${themeClasses.bg} text-white`}>
                                <FarmerIcon className="w-8 h-8" />
                            </div>
                        )}
                        <div className={`max-w-xl p-3 rounded-2xl ${msg.sender === 'user' ? themeClasses.userBubble : 'bg-gray-100 dark:bg-gray-700 text-gray-800 dark:text-gray-200'}`}>
                            <SimpleMarkdown text={msg.text} />
                        </div>
                    </div>
                ))}
                {isLoading && (
                    <div className="flex items-end gap-3 max-w-4xl mx-auto justify-start">
                        <div className={`w-10 h-10 rounded-full flex-shrink-0 flex items-center justify-center ${themeClasses.bg} text-white`}>
                            <FarmerIcon className="w-8 h-8" />
                        </div>
                        <div className="p-3 rounded-2xl bg-gray-100 dark:bg-gray-700 text-gray-800 dark:text-gray-200">
                            <div className="flex items-center space-x-1">
                                <span className="w-2 h-2 bg-gray-500 rounded-full animate-pulse delay-75"></span>
                                <span className="w-2 h-2 bg-gray-500 rounded-full animate-pulse delay-150"></span>
                                <span className="w-2 h-2 bg-gray-500 rounded-full animate-pulse delay-300"></span>
                            </div>
                        </div>
                    </div>
                )}
            </div>

            <footer className="p-4 border-t bg-white dark:bg-gray-800 dark:border-gray-700">
                <div className="max-w-4xl mx-auto">
                    <div className="flex items-center space-x-2">
                        <input
                            type="text"
                            value={input}
                            onChange={(e) => setInput(e.target.value)}
                            onKeyPress={(e) => e.key === 'Enter' && handleSendMessage()}
                            placeholder="Ask about Di Grow..."
                            className={`flex-grow px-4 py-3 border rounded-full focus:outline-none focus:ring-2 bg-gray-100 dark:bg-gray-700 dark:text-white dark:border-gray-600 ${themeClasses.ring}`}
                            disabled={isLoading}
                        />
                        <button
                            onClick={handleSendMessage}
                            disabled={isLoading || input.trim() === ''}
                            className={`p-3 rounded-full text-white transition-colors ${themeClasses.bg} ${isLoading || input.trim() === '' ? 'opacity-50 cursor-not-allowed' : themeClasses.hoverBg}`}
                        >
                            <PaperAirplaneIcon className="h-6 w-6" />
                        </button>
                    </div>
                    {!isEmbedded && (
                        <>
                            <p className="text-xs text-center text-gray-500 dark:text-gray-400 mt-2">Di Grow Assistant can sometimes make mistakes. Consider checking important information.</p>
                            <div className="text-center mt-3">
                                <button 
                                    onClick={() => setShowEmbed(!showEmbed)}
                                    className={`inline-flex items-center px-4 py-2 text-sm font-semibold rounded-full transition-colors ${themeClasses.button}`}
                                >
                                    <CodeBracketIcon className="h-5 w-5 mr-2" />
                                    Embed on your site
                                </button>
                            </div>
                            {showEmbed && (
                                <div className="mt-4 p-4 bg-gray-100 dark:bg-gray-700 rounded-lg text-left">
                                    <p className="text-sm text-gray-800 dark:text-gray-200 font-medium">Copy and paste this code into your website's HTML:</p>
                                    <p className="text-xs text-gray-500 dark:text-gray-400 mb-2">You can adjust the width and height attributes to fit your layout.</p>
                                    <div className="relative mt-2 bg-gray-900 dark:bg-black rounded-md p-3">
                                        <code className="text-sm text-yellow-300 break-all">{embedCode}</code>
                                        <button 
                                            onClick={handleCopy}
                                            className="absolute top-2 right-2 p-1.5 bg-gray-700 hover:bg-gray-600 rounded-md text-gray-300"
                                            aria-label="Copy code"
                                        >
                                            {copied ? <CheckIcon className="h-5 w-5 text-green-400" /> : <ClipboardIcon className="h-5 w-5" />}
                                        </button>
                                    </div>
                                </div>
                            )}
                        </>
                    )}
                </div>
            </footer>
        </div>
    );
};

export default Chatbot;
