import React, { useState, useRef, useEffect } from 'react';
import { Send, Bot, User } from 'lucide-react';

interface Message {
  id: string;
  text: string;
  isBot: boolean;
  timestamp: Date;
}

const Chatbot: React.FC = () => {
  const [messages, setMessages] = useState<Message[]>([
    {
      id: '1',
      text: "مرحبا! 👋 أنا مساعدك الذكي.\nازاي أقدر أساعدك النهارده؟",
      isBot: true,
      timestamp: new Date(),
    },
  ]);

  const [input, setInput] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  const sendMessage = () => {
    if (!input.trim()) return;

    const userMessage: Message = {
      id: Date.now().toString(),
      text: input.trim(),
      isBot: false,
      timestamp: new Date(),
    };

    setMessages(prev => [...prev, userMessage]);
    setInput('');
    setIsTyping(true);

    setTimeout(() => {
      const botReplies = [
        "شكراً على سؤالك! ",
        "حلو أوي! خليني أساعدك...",
        "تمام، فهمت سؤالك...",
        "أنا هنا عشان أساعدك في أي حاجة.",
        "ده سؤال جميل!",
      ];

      const botMessage: Message = {
        id: (Date.now() + 1).toString(),
        text: botReplies[Math.floor(Math.random() * botReplies.length)] + 
              "\n\n(ده رد تجريبي حالياً)",
        isBot: true,
        timestamp: new Date(),
      };

      setMessages(prev => [...prev, botMessage]);
      setIsTyping(false);
    }, 800);
  };

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      sendMessage();
    }
  };

  return (
    <div className="flex flex-col h-screen bg-[#0a0a0a] text-white font-sans">
      <div className="bg-[#111] border-b border-gray-800 px-6 py-5 flex items-center gap-4">
        <div className="w-11 h-11 bg-gradient-to-br from-violet-500 to-fuchsia-500 rounded-2xl flex items-center justify-center">
          <Bot className="w-7 h-7" />
        </div>
        <div>
          <h1 className="text-2xl font-bold">مساعدي الذكي</h1>
          <p className="text-emerald-400 text-sm flex items-center gap-2">
            <span className="w-2.5 h-2.5 bg-emerald-400 rounded-full animate-pulse"></span>
          </p>
        </div>
      </div>

      <div className="flex-1 overflow-y-auto p-6 space-y-7 bg-[radial-gradient(#27272a_1px,transparent_1px)] [background-size:25px_25px]">
        {messages.map((msg) => (
          <div key={msg.id} className={`flex ${msg.isBot ? 'justify-start' : 'justify-end'}`}>
            <div className={`flex gap-4 max-w-[78%] ${msg.isBot ? '' : 'flex-row-reverse'}`}>
              <div className={`w-9 h-9 rounded-2xl flex-shrink-0 flex items-center justify-center
                ${msg.isBot ? 'bg-gradient-to-br from-violet-500 to-fuchsia-500' : 'bg-zinc-700'}`}>
                {msg.isBot ? <Bot className="w-5 h-5" /> : <User className="w-5 h-5" />}
              </div>

              <div className={`px-5 py-4 rounded-3xl text-[15.5px] leading-relaxed
                ${msg.isBot ? 'bg-[#18181b] rounded-tl-none' : 'bg-violet-600 rounded-tr-none'}`}>
                {msg.text}
              </div>
            </div>
          </div>
        ))}

        {isTyping && (
          <div className="flex justify-start">
            <div className="flex gap-4">
              <div className="w-9 h-9 bg-gradient-to-br from-violet-500 to-fuchsia-500 rounded-2xl flex items-center justify-center">
                <Bot className="w-5 h-5" />
              </div>
              <div className="bg-[#18181b] px-5 py-4 rounded-3xl rounded-tl-none">
               
              </div>
            </div>
          </div>
        )}

        <div ref={messagesEndRef} />
      </div>

      
      <div className="p-6 bg-[#111] border-t border-gray-800">
        <div className="max-w-4xl mx-auto relative">
          <textarea
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyDown={handleKeyDown}
            placeholder="اكتب رسالتك هنا..."
            rows={1}
            className="w-full bg-zinc-900 border border-zinc-700 rounded-3xl px-6 py-4 pr-20 resize-y min-h-[58px] max-h-[180px] focus:outline-none focus:border-violet-500 text-[15.5px]"
          />
          <button
            onClick={sendMessage}
            disabled={!input.trim() || isTyping}
            className="absolute right-4 bottom-4 bg-violet-600 hover:bg-violet-500 disabled:bg-zinc-700 p-4 rounded-2xl transition-all"
          >
            <Send className="w-5 h-5" />
          </button>
        </div>
      </div>
    </div>
  );
};

export default Chatbot;