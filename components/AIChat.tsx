import React, { useState, useRef, useEffect } from 'react';
import { MessageSquare, X, Send, Bot, Sparkles, User } from 'lucide-react';

interface Message {
  id: number;
  text: string;
  sender: 'user' | 'bot';
}

const AIChat: React.FC = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState<Message[]>([
    { id: 1, text: "Hello! I'm Virtual Arasy. I can tell you about my tech stack, my government work, or help you download my CV. Try asking: 'What is your tech stack?'", sender: 'bot' }
  ]);
  const [input, setInput] = useState("");
  const [isTyping, setIsTyping] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages, isOpen]);

  const handleSend = () => {
    if (!input.trim()) return;

    const userMsg: Message = { id: Date.now(), text: input, sender: 'user' };
    setMessages(prev => [...prev, userMsg]);
    setInput("");
    setIsTyping(true);

    // Simulated AI Logic
    setTimeout(() => {
      let botResponse = "I'm not sure about that. Try asking about my projects, skills, or contact info.";
      const lowerInput = userMsg.text.toLowerCase();

      if (lowerInput.includes("stack") || lowerInput.includes("tech")) {
        botResponse = "I specialize in Python (TensorFlow, PyTorch) for AI, and Next.js/React for frontend. I build backends with FastAPI and deploy on GCP/AWS using Docker & Kubernetes.";
      } else if (lowerInput.includes("resume") || lowerInput.includes("cv")) {
        botResponse = "You can download my full CV using the button in the Hero section, or email me at arasyjamilmuhammad@gmail.com for a specific version.";
      } else if (lowerInput.includes("contact") || lowerInput.includes("email")) {
        botResponse = "Best way to reach me is via email: arasyjamilmuhammad@gmail.com or LinkedIn. I'm open to enterprise consulting.";
      } else if (lowerInput.includes("government") || lowerInput.includes("ministry")) {
        botResponse = "I serve as a National Appointee (SK Pusat) for the Ministry of Investment (validating 3000+ NIBs) and Ministry of Religious Affairs (Halal Certification).";
      } else if (lowerInput.includes("hello") || lowerInput.includes("hi")) {
        botResponse = "Hi there! Ready to build something scalable and intelligent?";
      }

      const botMsg: Message = { id: Date.now() + 1, text: botResponse, sender: 'bot' };
      setMessages(prev => [...prev, botMsg]);
      setIsTyping(false);
    }, 1500);
  };

  return (
    <div className="fixed bottom-6 right-6 z-[9999] font-sans">
      {!isOpen && (
        <button 
          onClick={() => setIsOpen(true)}
          className="group relative flex items-center justify-center w-14 h-14 bg-blue-600 rounded-full text-white shadow-[0_0_30px_rgba(37,99,235,0.5)] hover:bg-blue-500 transition-all hover:scale-110 active:scale-95"
        >
           <Bot size={28} />
           <span className="absolute top-0 right-0 w-3 h-3 bg-green-400 rounded-full border-2 border-black animate-pulse"></span>
           
           {/* Tooltip */}
           <div className="absolute right-16 bg-white text-black text-xs font-bold px-3 py-1.5 rounded-lg opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap shadow-lg pointer-events-none">
             Chat with Virtual Arasy
           </div>
        </button>
      )}

      {isOpen && (
        <div className="w-[350px] md:w-[400px] h-[500px] bg-black/80 backdrop-blur-xl border border-white/10 rounded-2xl shadow-2xl flex flex-col overflow-hidden animate-fade-in-up">
           {/* Header */}
           <div className="bg-gradient-to-r from-blue-900/50 to-slate-900/50 p-4 border-b border-white/5 flex justify-between items-center">
              <div className="flex items-center gap-3">
                 <div className="w-8 h-8 rounded-full bg-blue-500/20 flex items-center justify-center border border-blue-500/30">
                    <Bot size={18} className="text-blue-400" />
                 </div>
                 <div>
                    <h3 className="text-white font-bold text-sm">Virtual Arasy</h3>
                    <div className="flex items-center gap-1.5">
                       <span className="w-1.5 h-1.5 bg-green-500 rounded-full"></span>
                       <span className="text-[10px] text-slate-400 uppercase tracking-wider">Online</span>
                    </div>
                 </div>
              </div>
              <button onClick={() => setIsOpen(false)} className="text-slate-400 hover:text-white transition-colors">
                 <X size={20} />
              </button>
           </div>

           {/* Messages */}
           <div className="flex-1 overflow-y-auto p-4 space-y-4">
              {messages.map((msg) => (
                 <div key={msg.id} className={`flex ${msg.sender === 'user' ? 'justify-end' : 'justify-start'}`}>
                    {msg.sender === 'bot' && (
                        <div className="w-6 h-6 rounded-full bg-blue-500/20 flex-shrink-0 mr-2 flex items-center justify-center mt-1">
                            <Sparkles size={12} className="text-blue-400" />
                        </div>
                    )}
                    <div className={`max-w-[80%] p-3 rounded-2xl text-sm leading-relaxed ${
                        msg.sender === 'user' 
                        ? 'bg-blue-600 text-white rounded-br-none' 
                        : 'bg-white/10 text-slate-200 rounded-bl-none border border-white/5'
                    }`}>
                        {msg.text}
                    </div>
                 </div>
              ))}
              {isTyping && (
                  <div className="flex justify-start">
                     <div className="w-6 h-6 rounded-full bg-blue-500/20 flex-shrink-0 mr-2 flex items-center justify-center mt-1">
                        <Sparkles size={12} className="text-blue-400" />
                     </div>
                     <div className="bg-white/10 p-3 rounded-2xl rounded-bl-none border border-white/5">
                        <div className="flex gap-1">
                            <span className="w-1.5 h-1.5 bg-slate-400 rounded-full animate-bounce"></span>
                            <span className="w-1.5 h-1.5 bg-slate-400 rounded-full animate-bounce" style={{ animationDelay: '0.1s' }}></span>
                            <span className="w-1.5 h-1.5 bg-slate-400 rounded-full animate-bounce" style={{ animationDelay: '0.2s' }}></span>
                        </div>
                     </div>
                  </div>
              )}
              <div ref={messagesEndRef} />
           </div>

           {/* Input */}
           <div className="p-4 border-t border-white/5 bg-black/40">
              <form 
                onSubmit={(e) => { e.preventDefault(); handleSend(); }}
                className="flex items-center gap-2"
              >
                 <input 
                    type="text" 
                    value={input}
                    onChange={(e) => setInput(e.target.value)}
                    placeholder="Ask about my skills..."
                    className="flex-1 bg-white/5 border border-white/10 rounded-full px-4 py-2.5 text-sm text-white focus:outline-none focus:border-blue-500/50 transition-colors placeholder-slate-500"
                 />
                 <button 
                    type="submit"
                    className="p-2.5 bg-blue-600 rounded-full text-white hover:bg-blue-500 transition-colors disabled:opacity-50"
                    disabled={!input.trim()}
                 >
                    <Send size={16} />
                 </button>
              </form>
           </div>
        </div>
      )}
    </div>
  );
};

export default AIChat;