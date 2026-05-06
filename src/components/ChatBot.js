import React, { useState, useEffect, useRef } from 'react';
import './ChatBot.css';
import { FaPlus, FaPaperPlane, FaArrowLeft, FaUserCircle } from 'react-icons/fa';
import { RiRobot3Fill } from 'react-icons/ri';

const initialBotMessage = {
  id: 1,
  type: 'bot',
  text: 'أهلاً، أنا Edu Guide مساعد الطلاب. كيف يمكنني مساعدتك اليوم؟',
  isWelcome: true
};

function ChatBot() {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState([]);
  const [inputText, setInputText] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  const messagesEndRef = useRef(null);

  const suggestions = [
    'كيف أقدم على الجامعة؟',
    'ما هي المستندات المطلوبة؟',
    'ما هي حالة طلبي؟',
    'اعرض لي السكن المتاح بالقرب من الجامعة',
    'اعرض لي المطاعم القريبة من الجامعة',
    'ما هي وسائل النقل المتاحة؟',
    'ما هي تخصصات الجامعة؟',
    'ما هي رسوم التسجيل؟'
  ];

  useEffect(() => {
    if (isOpen && messages.length === 0) {
      setMessages([initialBotMessage]);
    }
  }, [isOpen, messages.length, initialBotMessage]);

  useEffect(() => {
    scrollToBottom();
  }, [messages, isTyping]);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  const toggleChat = () => setIsOpen(!isOpen);

  const handleNewChat = () => {
    setMessages([initialBotMessage]);
    setInputText('');
    setIsTyping(false);
  };

  const getBotResponse = (text) => {
    const input = text.toLowerCase();

    if (input.includes('تقديم') || input.includes('قبول') || input.includes('تسجيل')) {
      return "يمكنك التقديم من خلال صفحة التقديم الإلكتروني، ثم تعبئة البيانات الشخصية ورفع المستندات المطلوبة.";
    }
    if (input.includes('مستندات') || input.includes('أوراق') || input.includes('وثائق')) {
      return "عادةً تشمل المستندات المطلوبة: صورة الهوية أو جواز السفر، شهادة الثانوية العامة، صورة شخصية، وأي وثائق إضافية حسب التخصص.";
    }
    if (input.includes('حالة الطلب') || input.includes('طلبي') || input.includes('متابعة الطلب')) {
      return "يمكنك متابعة حالة طلبك من خلال صفحة حالة الطلب باستخدام رقم الطلب أو الرقم الوطني.";
    }
    if (input.includes('سكن') || input.includes('سكنات') || input.includes('بالقرب من الجامعة')) {
      return "يمكنني عرض خيارات السكن القريبة من جامعة الزيتونة مع معلومات الموقع، التواصل، والمسافة التقريبية.";
    }
    if (input.includes('مطاعم') || input.includes('كافيه') || input.includes('أكل')) {
      return "يمكنني عرض المطاعم والكافيهات القريبة من جامعة الزيتونة مع المسافة والموقع.";
    }
    if (input.includes('نقل') || input.includes('مواصلات') || input.includes('باص')) {
      return "يمكنني عرض وسائل النقل المتاحة للجامعة مثل الباصات، التكاسي، وتطبيقات النقل.";
    }
    if (input.includes('تخصصات') || input.includes('كليات') || input.includes('برامج')) {
      return "تضم الجامعة عدة كليات مثل تكنولوجيا المعلومات، الهندسة، الأعمال، الصيدلة، التمريض، الحقوق، الآداب، العمارة والتصميم، والعلوم الطبية التطبيقية.";
    }
    if (input.includes('رسوم') || input.includes('أقساط') || input.includes('سعر الساعة')) {
      return "تختلف الرسوم حسب التخصص وعدد الساعات، ويمكن عرض تفاصيل الرسوم من صفحة التخصصات أو القبول والتسجيل.";
    }

    return "لم أفهم سؤالك تمامًا، يمكنك سؤالي عن التقديم، المستندات، حالة الطلب، السكن، المطاعم، النقل، أو التخصصات.";
  };

  const sendMessage = (text) => {
    if (!text.trim()) return;

    const newUserMessage = {
      id: Date.now(),
      type: 'user',
      text: text
    };

    setMessages(prev => [...prev, newUserMessage]);
    setInputText('');
    setIsTyping(true);

    // Simulate bot thinking/typing
    setTimeout(() => {
      const botResponse = {
        id: Date.now() + 1,
        type: 'bot',
        text: getBotResponse(text)
      };
      setMessages(prev => [...prev, botResponse]);
      setIsTyping(false);
    }, 1500);
  };

  const handleSuggestionClick = (suggestion) => {
    sendMessage(suggestion);
  };

  return (
    <>
      {/* Floating Robot Icon Trigger */}
      <div className="ai-robot-trigger" onClick={toggleChat}>
        <RiRobot3Fill className="robot-icon-svg" />
      </div>

      {/* Chat Modal Overlay */}
      {isOpen && (
        <div className="chatbot-overlay">
          <div className="chatbot-modal animate-in">
            <div className="chatbot-glass-layer">

              {/* Header */}
              <div className="chatbot-header">
                <div className="header-right">
                  <button className="back-btn" onClick={toggleChat}>
                    <FaArrowLeft />
                  </button>
                </div>

                <div className="header-left">
                  <button className="new-chat-btn" onClick={handleNewChat}>
                    <FaPlus />
                    <span>New Chat</span>
                  </button>
                </div>
              </div>

              {/* Chat Body - Message area */}
              <div className="chatbot-body">
                {messages.map((msg) => (
                  <div key={msg.id} className={`message-row ${msg.type}`}>
                    {msg.type === 'bot' && (
                      <div className="bot-avatar">
                        <RiRobot3Fill />
                      </div>
                    )}

                    <div className={`message-bubble ${msg.type === 'user' ? 'user-bubble' : 'bot-bubble'}`}>
                      <p>{msg.text}</p>

                      {msg.isWelcome && (
                        <div className="suggestions-grid">
                          {suggestions.map((s, i) => (
                            <button
                              key={i}
                              className="suggestion-chip"
                              onClick={() => handleSuggestionClick(s)}
                            >
                              {s}
                            </button>
                          ))}
                        </div>
                      )}
                    </div>

                    {msg.type === 'user' && (
                      <div className="user-avatar">
                        <FaUserCircle />
                      </div>
                    )}
                  </div>
                ))}

                {isTyping && (
                  <div className="message-row bot">
                    <div className="bot-avatar">
                      <RiRobot3Fill />
                    </div>
                    <div className="bot-bubble typing-bubble">
                      <div className="typing-dots">
                        <span></span>
                        <span></span>
                        <span></span>
                      </div>
                    </div>
                  </div>
                )}

                <div ref={messagesEndRef} />
              </div>

              {/* Chat Footer - Input Area */}
              <div className="chatbot-footer">
                <form
                  className="input-wrapper"
                  onSubmit={(e) => {
                    e.preventDefault();
                    sendMessage(inputText);
                  }}
                >
                  <button type="submit" className="send-btn" disabled={!inputText.trim()}>
                    <FaPaperPlane className="send-icon" />
                  </button>
                  <input
                    type="text"
                    placeholder="ماذا تريد أن تعرف ؟"
                    dir="rtl"
                    value={inputText}
                    onChange={(e) => setInputText(e.target.value)}
                  />
                </form>
              </div>

              {/* Branding Watermark */}
              <div className="chatbot-watermark">
                EduGuide
              </div>
            </div>
          </div>
        </div>
      )}
    </>
  );
}

export default ChatBot;
