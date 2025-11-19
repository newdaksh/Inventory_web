import React, { useState, useRef, useEffect } from 'react';
import { generateBusinessInsight } from '../services/geminiService';
import { ChatMessage } from '../types';
import { USER_AVATAR } from '../constants';

const AiAssistant: React.FC = () => {
  const [input, setInput] = useState('');
  const [messages, setMessages] = useState<ChatMessage[]>([
      { id: '1', role: 'model', text: "Hello! I'm your Business Assistant. I can help summarize sales, track inventory, and provide business tips. What would you like to know today?", timestamp: new Date() }
  ]);
  const [loading, setLoading] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  const handleSend = async () => {
    if (!input.trim()) return;

    const userMessage: ChatMessage = {
      id: Date.now().toString(),
      role: 'user',
      text: input,
      timestamp: new Date(),
    };

    setMessages((prev) => [...prev, userMessage]);
    setInput('');
    setLoading(true);

    const insight = await generateBusinessInsight(userMessage.text);

    const aiMessage: ChatMessage = {
      id: (Date.now() + 1).toString(),
      role: 'model',
      text: insight,
      timestamp: new Date(),
    };

    setMessages((prev) => [...prev, aiMessage]);
    setLoading(false);
  };

  return (
    <div className="flex h-[calc(100vh-72px)] flex-col bg-white">
        {/* Header */}
        <div className="p-6 border-b border-border-light flex justify-between items-center">
            <div>
                <h1 className="text-xl font-bold text-text-primary flex items-center gap-2">
                    <span className="material-symbols-outlined text-primary">auto_awesome</span>
                    Business Assistant
                </h1>
            </div>
            <button className="text-text-secondary hover:bg-gray-100 p-2 rounded-full">
                <span className="material-symbols-outlined">more_vert</span>
            </button>
        </div>

        {/* Chat Area */}
        <div className="flex-1 overflow-y-auto p-6 bg-background-light">
            <div className="max-w-3xl mx-auto space-y-6">
                {messages.map((msg) => (
                    <div key={msg.id} className={`flex items-end gap-3 ${msg.role === 'user' ? 'flex-row-reverse' : ''}`}>
                        <div className={`size-8 rounded-full flex items-center justify-center shrink-0 ${msg.role === 'model' ? 'bg-primary/20 text-primary' : 'bg-cover'}`}
                             style={msg.role === 'user' ? { backgroundImage: `url("${USER_AVATAR}")` } : {}}>
                            {msg.role === 'model' && <span className="material-symbols-outlined text-lg">smart_toy</span>}
                        </div>
                        <div className={`max-w-[80%] p-4 rounded-2xl shadow-sm text-sm leading-relaxed ${
                            msg.role === 'user' 
                            ? 'bg-primary text-white rounded-br-none' 
                            : 'bg-white text-text-primary rounded-bl-none border border-border-light'
                        }`}>
                            {msg.text}
                        </div>
                    </div>
                ))}
                {loading && (
                     <div className="flex items-end gap-3">
                        <div className="size-8 rounded-full bg-primary/20 text-primary flex items-center justify-center shrink-0">
                            <span className="material-symbols-outlined text-lg">smart_toy</span>
                        </div>
                        <div className="bg-white border border-border-light p-4 rounded-2xl rounded-bl-none shadow-sm">
                            <div className="flex gap-1">
                                <div className="w-2 h-2 bg-gray-400 rounded-full animate-bounce"></div>
                                <div className="w-2 h-2 bg-gray-400 rounded-full animate-bounce delay-75"></div>
                                <div className="w-2 h-2 bg-gray-400 rounded-full animate-bounce delay-150"></div>
                            </div>
                        </div>
                    </div>
                )}
                <div ref={messagesEndRef} />
            </div>
        </div>

        {/* Input Area */}
        <div className="p-4 bg-white border-t border-border-light">
            <div className="max-w-3xl mx-auto">
                {/* Suggestions */}
                <div className="flex gap-2 mb-3 overflow-x-auto no-scrollbar">
                    {['Summarize sales', 'Low stock items?', 'Marketing ideas'].map(suggestion => (
                        <button key={suggestion} onClick={() => setInput(suggestion)} className="whitespace-nowrap px-3 py-1.5 rounded-full bg-primary/5 text-primary text-xs font-bold border border-primary/10 hover:bg-primary/10 transition-colors">
                            {suggestion}
                        </button>
                    ))}
                </div>
                <div className="relative flex items-center">
                    <input 
                        type="text" 
                        value={input}
                        onChange={(e) => setInput(e.target.value)}
                        onKeyDown={(e) => e.key === 'Enter' && handleSend()}
                        placeholder="Ask about your store's performance..."
                        className="w-full h-12 pl-4 pr-12 rounded-xl border border-border-light bg-background-light focus:ring-2 focus:ring-primary/50 focus:bg-white transition-all"
                    />
                    <button 
                        onClick={handleSend}
                        disabled={!input.trim() || loading}
                        className="absolute right-2 p-2 bg-primary text-white rounded-lg hover:bg-primary/90 disabled:opacity-50 disabled:hover:bg-primary transition-colors"
                    >
                        <span className="material-symbols-outlined text-xl block">send</span>
                    </button>
                </div>
            </div>
        </div>
    </div>
  );
};

export default AiAssistant;