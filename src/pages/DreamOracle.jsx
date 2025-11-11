import React, { useState, useRef, useEffect } from 'react';
import { Send, Moon, Sparkles, Stars, Heart } from 'lucide-react';
import { usePost } from "../hooks/useApi";
import { dreamService } from "../services/api/dreamService";

export default function DreamOracle() {
  const [messages, setMessages] = useState([
    {
      role: 'assistant',
      content: 'Xin chào! Tôi là trợ lý giải mã giấc mơ của bạn. Hãy chia sẻ giấc mơ của bạn và tôi sẽ giúp bạn khám phá ý nghĩa ẩn giấu bên trong...',
      timestamp: new Date()
    }
  ]);
  const [input, setInput] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  const messagesEndRef = useRef(null);
  const [stars, setStars] = useState([]);

  
  const { 
    data: apiResponse, 
    error, 
    loading: apiLoading, 
    execute: interpretDream 
  } = usePost('', {}, false);

  
  useEffect(() => {
    const newStars = Array.from({ length: 50 }, () => ({
      left: Math.random() * 100,
      top: Math.random() * 100,
      size: Math.random() * 2 + 1,
      duration: Math.random() * 3 + 2
    }));
    setStars(newStars);
  }, []);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

 
  useEffect(() => {
    if (apiResponse) {
     
      
      const botMessage = {
        role: 'assistant',
        content: apiResponse.interpretation || 'Đã nhận được kết quả giải mã.',
        timestamp: new Date(),
       
        data: {
          interpretation: apiResponse.interpretation,
          luckyNumbers: apiResponse.luckyNumbers || [],
          response: apiResponse.response || ''
        }
      };

      setMessages(prev => [...prev, botMessage]);
      setIsTyping(false);
    }
  }, [apiResponse]);

 
  useEffect(() => {
    if (error) {
      console.error('API Error:', error);
      
      const errorMessage = {
        role: 'assistant',
        content: `Lỗi: ${error}`,
        timestamp: new Date(),
        isError: true
      };

      setMessages(prev => [...prev, errorMessage]);
      setIsTyping(false);
    }
  }, [error]);

  const handleSend = async () => {
    if (!input.trim() || isTyping) return;

    const userMessage = {
      role: 'user',
      content: input,
      timestamp: new Date()
    };

    setMessages(prev => [...prev, userMessage]);
    const dreamText = input;
    setInput('');
    setIsTyping(true);

    try {
      const config = dreamService.getInterpretDreamConfig(dreamText);
      console.log('Sending request with config:', config);
      
      await interpretDream(config.url, config.options);
    } catch (err) {
      console.error('Error calling API:', err);
      setIsTyping(false);
    }
  };

  const handleKeyPress = (e) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      handleSend();
    }
  };

  const clearChat = () => {
    setMessages([
      {
        role: 'assistant',
        content: 'Xin chào! Tôi là trợ lý giải mã giấc mơ của bạn. Hãy chia sẻ giấc mơ của bạn và tôi sẽ giúp bạn khám phá ý nghĩa ẩn giấu bên trong...',
        timestamp: new Date()
      }
    ]);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-indigo-950 via-purple-900 to-indigo-900 relative overflow-hidden">
     
      <div className="absolute inset-0 overflow-hidden">
        {stars.map((star, i) => (
          <div
            key={i}
            className="absolute rounded-full bg-white animate-pulse"
            style={{
              left: `${star.left}%`,
              top: `${star.top}%`,
              width: `${star.size}px`,
              height: `${star.size}px`,
              animationDuration: `${star.duration}s`,
              opacity: 0.6
            }}
          />
        ))}
      </div>

      
      <div className="absolute top-20 left-20 w-72 h-72 bg-purple-500 rounded-full mix-blend-multiply filter blur-3xl opacity-20 animate-pulse"></div>
      <div className="absolute bottom-20 right-20 w-72 h-72 bg-indigo-500 rounded-full mix-blend-multiply filter blur-3xl opacity-20 animate-pulse" style={{ animationDelay: '1s' }}></div>

      <div className="relative z-10 flex flex-col h-screen max-w-4xl mx-auto p-4">
       
        <div className="bg-white/10 backdrop-blur-xl rounded-2xl p-6 mb-4 shadow-2xl border border-white/20">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="bg-gradient-to-br from-purple-400 to-indigo-500 p-3 rounded-xl shadow-lg">
                <Moon className="w-8 h-8 text-white" />
              </div>
              <div>
                <h1 className="text-2xl font-bold text-white flex items-center gap-2">
                  Dream Interpreter
                  <Sparkles className="w-5 h-5 text-yellow-300" />
                </h1>
                <p className="text-purple-200 text-sm">Khám phá ý nghĩa giấc mơ của bạn</p>
              </div>
            </div>
            <div className="flex items-center gap-4">
              <div className="flex items-center gap-2 bg-green-500/20 px-4 py-2 rounded-full border border-green-400/30">
                <div className="w-2 h-2 bg-green-400 rounded-full animate-pulse"></div>
                <span className="text-green-300 text-sm font-medium">API Ready</span>
              </div>
              <button
                onClick={clearChat}
                className="bg-red-500/20 hover:bg-red-500/30 px-4 py-2 rounded-lg border border-red-400/30 text-red-300 text-sm transition-colors"
              >
                Xóa Chat
              </button>
            </div>
          </div>
        </div>

      
        <div className="flex-1 bg-white/5 backdrop-blur-xl rounded-2xl p-6 mb-4 overflow-y-auto shadow-2xl border border-white/10">
          <div className="space-y-4">
            {messages.map((message, index) => (
              <div
                key={index}
                className={`flex ${message.role === 'user' ? 'justify-end' : 'justify-start'} animate-fade-in`}
              >
                <div
                  className={`max-w-[85%] rounded-2xl p-4 shadow-lg ${
                    message.role === 'user'
                      ? 'bg-gradient-to-br from-purple-500 to-indigo-600 text-white'
                      : message.isError
                      ? 'bg-red-500/20 border border-red-400/30 text-red-100'
                      : 'bg-white/10 backdrop-blur-md text-white border border-white/20'
                  }`}
                >
                  {message.role === 'assistant' && !message.isError && (
                    <div className="flex items-center gap-2 mb-2">
                      <Stars className="w-4 h-4 text-yellow-300" />
                      <span className="text-xs text-purple-200 font-medium">Dream AI</span>
                    </div>
                  )}
                  
                 
                  <p className="text-sm leading-relaxed whitespace-pre-wrap mb-3">
                    {message.content}
                  </p>

                  {message.data?.luckyNumbers && message.data.luckyNumbers.length > 0 && (
                    <div className="mt-4 pt-4 border-t border-white/20">
                      <div className="flex items-center gap-2 mb-3">
                        <Heart className="w-4 h-4 text-pink-400" />
                        <span className="text-sm font-semibold text-purple-200">Số may mắn của bạn:</span>
                      </div>
                      <div className="flex gap-3 mb-3">
                        {message.data.luckyNumbers.map((number, idx) => (
                          <div
                            key={idx}
                            className="bg-gradient-to-br from-pink-500 to-purple-600 text-white rounded-full w-10 h-10 flex items-center justify-center font-bold text-sm shadow-lg transform hover:scale-110 transition-transform"
                          >
                            {number}
                          </div>
                        ))}
                      </div>
                    </div>
                  )}

                
                  {message.data?.response && (
                    <div className="mt-3 pt-3 border-t border-white/20">
                      <div className="flex items-center gap-2 mb-2">
                        <Sparkles className="w-4 h-4 text-yellow-300" />
                        <span className="text-sm font-semibold text-purple-200">Lời khuyên:</span>
                      </div>
                      <p className="text-sm text-purple-100 leading-relaxed">
                        {message.data.response}
                      </p>
                    </div>
                  )}

                
                  <p className="text-xs mt-3 opacity-60">
                    {message.timestamp.toLocaleTimeString('vi-VN', {
                      hour: '2-digit',
                      minute: '2-digit'
                    })}
                  </p>
                </div>
              </div>
            ))}
            
            {isTyping && (
              <div className="flex justify-start animate-fade-in">
                <div className="bg-white/10 backdrop-blur-md rounded-2xl p-4 border border-white/20">
                  <div className="flex items-center gap-2">
                    <div className="flex gap-1">
                      <div className="w-2 h-2 bg-purple-400 rounded-full animate-bounce"></div>
                      <div className="w-2 h-2 bg-purple-400 rounded-full animate-bounce" style={{ animationDelay: '0.1s' }}></div>
                      <div className="w-2 h-2 bg-purple-400 rounded-full animate-bounce" style={{ animationDelay: '0.2s' }}></div>
                    </div>
                    <span className="text-purple-200 text-sm">Đang phân tích giấc mơ...</span>
                  </div>
                </div>
              </div>
            )}
            <div ref={messagesEndRef} />
          </div>
        </div>

        
        <div className="bg-white/10 backdrop-blur-xl rounded-2xl p-4 shadow-2xl border border-white/20">
          <div className="flex items-end gap-3">
            <div className="flex-1 bg-white/10 rounded-xl p-3 border border-white/20 focus-within:border-purple-400 transition-all">
              <textarea
                value={input}
                onChange={(e) => setInput(e.target.value)}
                onKeyPress={handleKeyPress}
                placeholder="Chia sẻ giấc mơ của bạn..."
                className="w-full bg-transparent text-white placeholder-purple-300 outline-none resize-none"
                rows="2"
                disabled={isTyping}
              />
            </div>
            <button
              onClick={handleSend}
              disabled={!input.trim() || isTyping}
              className="bg-gradient-to-br from-purple-500 to-indigo-600 hover:from-purple-600 hover:to-indigo-700 disabled:opacity-50 disabled:cursor-not-allowed text-white p-4 rounded-xl shadow-lg transition-all transform hover:scale-105 active:scale-95"
            >
              <Send className="w-5 h-5" />
            </button>
          </div>
          <p className="text-purple-300 text-xs mt-2 text-center">
            Nhấn Enter để gửi • Shift + Enter để xuống dòng
          </p>
        </div>
      </div>
    </div>
  );
}