import { useState, useRef, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  MessageSquare, 
  X, 
  Send, 
  Loader2, 
  MinusCircle,
  Volume2,
  VolumeX,
  RefreshCw,
  ChevronDown,
} from 'lucide-react';
import TextareaAutosize from 'react-textarea-autosize';
import { useChatStore } from '../../store/chatStore';
import ReactMarkdown from 'react-markdown';
import { format } from 'date-fns';

const messageSound = new Audio('/message.mp3');

const ChatBot = () => {
  const [input, setInput] = useState('');
  const [showScrollButton, setShowScrollButton] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);
  const messagesContainerRef = useRef<HTMLDivElement>(null);
  const {
    messages,
    isOpen,
    isTyping,
    isSoundEnabled,
    unreadCount,
    addMessage,
    toggleChat,
    setTyping,
    clearMessages,
    toggleSound,
    markAsRead,
  } = useChatStore();

  const scrollToBottom = (behavior: ScrollBehavior = 'smooth') => {
    messagesEndRef.current?.scrollIntoView({ behavior });
  };

  useEffect(() => {
    if (isOpen) {
      scrollToBottom('auto');
      markAsRead();
    }
  }, [isOpen]);

  useEffect(() => {
    if (messages.length > 0 && isSoundEnabled && messages[messages.length - 1].role === 'assistant') {
      messageSound.play().catch(() => {});
    }
    scrollToBottom();
  }, [messages]);

  useEffect(() => {
    const container = messagesContainerRef.current;
    if (!container) return;

    const handleScroll = () => {
      const { scrollTop, scrollHeight, clientHeight } = container;
      setShowScrollButton(scrollHeight - scrollTop - clientHeight > 100);
    };

    container.addEventListener('scroll', handleScroll);
    return () => container.removeEventListener('scroll', handleScroll);
  }, []);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!input.trim()) return;

    const userMessage = input.trim();
    setInput('');
    addMessage('user', userMessage);
    setTyping(true);

    // Simulate AI response with more realistic delay
    const delay = Math.random() * 1000 + 1000; // Random delay between 1-2 seconds
    setTimeout(() => {
      const responses = [
        "I understand you're interested in our technology solutions. Could you tell me more about your specific requirements? This will help me provide the most relevant information.",
        "That's a great question about our services. We offer comprehensive solutions in FinTech, Healthcare, and SaaS development. Would you like me to elaborate on any particular area?",
        "I'd be happy to help you with that. SFON Technologies specializes in custom solutions tailored to your business needs. Let me know which aspect you'd like to explore further.",
        "Based on your inquiry, I think our enterprise solutions might be perfect for your needs. Would you like to schedule a consultation with one of our technical experts?",
        "Thank you for your interest! I can provide detailed information about our services, pricing, or schedule a demo. What would be most helpful for you?",
      ];
      const randomResponse = responses[Math.floor(Math.random() * responses.length)];
      addMessage('assistant', randomResponse);
      setTyping(false);
    }, delay);
  };

  return (
    <>
      {/* Chat Toggle Button */}
      <motion.button
        onClick={toggleChat}
        className="fixed bottom-6 right-6 z-50 bg-primary-600 text-white p-4 rounded-full shadow-lg hover:bg-primary-700 transition-colors"
        whileHover={{ scale: 1.1 }}
        whileTap={{ scale: 0.9 }}
      >
        {isOpen ? (
          <X size={24} />
        ) : (
          <div className="relative">
            <MessageSquare size={24} />
            {unreadCount > 0 && (
              <span className="absolute -top-2 -right-2 bg-secondary-500 text-white text-xs rounded-full w-5 h-5 flex items-center justify-center">
                {unreadCount}
              </span>
            )}
          </div>
        )}
      </motion.button>

      {/* Chat Window */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: 20, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 20, scale: 0.95 }}
            transition={{ duration: 0.2 }}
            className="fixed bottom-24 right-6 z-50 w-96 max-w-[calc(100vw-2rem)] bg-light-100 rounded-2xl shadow-xl border border-light-300 overflow-hidden"
          >
            {/* Header */}
            <div className="p-4 bg-light-200 border-b border-light-300 flex items-center justify-between">
              <div className="flex items-center">
                <div className="w-10 h-10 rounded-full bg-primary-600/20 flex items-center justify-center mr-3">
                  <MessageSquare className="w-5 h-5 text-primary-600" />
                </div>
                <div>
                  <h3 className="font-semibold text-light-900">SFON AI Assistant</h3>
                  <p className="text-sm text-light-700">Always here to help</p>
                </div>
              </div>
              <div className="flex items-center space-x-2">
                <button
                  onClick={toggleSound}
                  className="text-light-700 hover:text-light-900 transition-colors p-2"
                  title={isSoundEnabled ? 'Mute notifications' : 'Unmute notifications'}
                >
                  {isSoundEnabled ? <Volume2 size={18} /> : <VolumeX size={18} />}
                </button>
                <button
                  onClick={clearMessages}
                  className="text-light-700 hover:text-light-900 transition-colors p-2"
                  title="Clear chat"
                >
                  <RefreshCw size={18} />
                </button>
                <button
                  onClick={toggleChat}
                  className="text-light-700 hover:text-light-900 transition-colors p-2"
                  title="Minimize chat"
                >
                  <MinusCircle size={18} />
                </button>
              </div>
            </div>

            {/* Messages */}
            <div
              ref={messagesContainerRef}
              className="h-96 overflow-y-auto p-4 space-y-4 scroll-smooth"
            >
              {messages.map((message) => (
                <div
                  key={message.id}
                  className={`flex items-start ${
                    message.role === 'user' ? 'flex-row-reverse' : ''
                  }`}
                >
                  <div
                    className={`w-8 h-8 rounded-full flex items-center justify-center mx-3 mt-1 ${
                      message.role === 'user'
                        ? 'bg-secondary-600/20'
                        : 'bg-primary-600/20'
                    }`}
                  >
                    {message.role === 'user' ? (
                      <div className="w-4 h-4 rounded-full bg-secondary-500" />
                    ) : (
                      <MessageSquare className="w-4 h-4 text-primary-600" />
                    )}
                  </div>
                  <div className="max-w-[75%]">
                    <div
                      className={`p-3 rounded-lg ${
                        message.role === 'user'
                          ? 'bg-secondary-600/20 text-light-900 rounded-tr-none'
                          : 'bg-light-200/50 text-light-800 rounded-tl-none'
                      }`}
                    >
                      <ReactMarkdown className="text-sm prose max-w-none">
                        {message.content}
                      </ReactMarkdown>
                    </div>
                    <div
                      className={`text-xs text-light-600 mt-1 ${
                        message.role === 'user' ? 'text-right' : 'text-left'
                      }`}
                    >
                      {format(new Date(message.timestamp), 'HH:mm')}
                    </div>
                  </div>
                </div>
              ))}

              {/* Typing Indicator */}
              {isTyping && (
                <div className="flex items-start">
                  <div className="w-8 h-8 rounded-full bg-primary-600/20 flex items-center justify-center mr-3 mt-1">
                    <Loader2 className="w-4 h-4 text-primary-600 animate-spin" />
                  </div>
                  <div className="flex-1 bg-light-200/50 rounded-lg rounded-tl-none p-3">
                    <div className="flex space-x-2">
                      <span className="w-2 h-2 bg-light-700 rounded-full animate-bounce" />
                      <span className="w-2 h-2 bg-light-700 rounded-full animate-bounce delay-100" />
                      <span className="w-2 h-2 bg-light-700 rounded-full animate-bounce delay-200" />
                    </div>
                  </div>
                </div>
              )}
              <div ref={messagesEndRef} />
            </div>

            {/* Scroll to Bottom Button */}
            <AnimatePresence>
              {showScrollButton && (
                <motion.button
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: 10 }}
                  onClick={() => scrollToBottom()}
                  className="absolute bottom-20 right-4 bg-primary-600 text-white p-2 rounded-full shadow-lg hover:bg-primary-700 transition-colors"
                >
                  <ChevronDown size={20} />
                </motion.button>
              )}
            </AnimatePresence>

            {/* Input Form */}
            <form onSubmit={handleSubmit} className="p-4 border-t border-light-300">
              <div className="flex items-end space-x-2">
                <div className="flex-1 relative">
                  <TextareaAutosize
                    value={input}
                    onChange={(e) => setInput(e.target.value)}
                    placeholder="Type your message..."
                    className="w-full bg-light-200 border border-light-300 rounded-lg px-4 py-2 text-sm text-light-900 focus:outline-none focus:ring-2 focus:ring-primary-600 resize-none max-h-32"
                    maxRows={4}
                    onKeyDown={(e) => {
                      if (e.key === 'Enter' && !e.shiftKey) {
                        e.preventDefault();
                        handleSubmit(e);
                      }
                    }}
                  />
                  <div className="absolute right-2 bottom-2 text-xs text-light-600">
                    Press Enter to send, Shift + Enter for new line
                  </div>
                </div>
                <button
                  type="submit"
                  disabled={!input.trim() || isTyping}
                  className="bg-primary-600 text-white p-2 rounded-lg hover:bg-primary-700 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  <Send size={20} />
                </button>
              </div>
            </form>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
};

export default ChatBot;