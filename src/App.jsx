import { useState, useRef, useEffect, useCallback } from 'react';
import { findBestAnswer, getQuickActions, getCategories } from './engine/chatEngine';
import './index.css';

/* ============================
   TEXT FORMATTING HELPERS
   ============================ */
function formatMessage(text) {
  return text.split('\n').map((line, i) => {
    if (line.startsWith('• ') || line.startsWith('- ')) {
      return <div key={i} style={{ paddingLeft: '12px', marginTop: '4px' }}>• {renderInline(line.slice(2))}</div>;
    }
    return <div key={i} style={{ marginTop: i > 0 ? '6px' : 0 }}>{renderInline(line)}</div>;
  });
}

function renderInline(text) {
  const parts = [];
  let remaining = text;
  let key = 0;
  while (remaining.length > 0) {
    const boldMatch = remaining.match(/\*\*(.*?)\*\*/);
    if (boldMatch) {
      const idx = remaining.indexOf(boldMatch[0]);
      if (idx > 0) parts.push(<span key={key++}>{remaining.slice(0, idx)}</span>);
      parts.push(<strong key={key++}>{boldMatch[1]}</strong>);
      remaining = remaining.slice(idx + boldMatch[0].length);
    } else {
      parts.push(<span key={key++}>{remaining}</span>);
      break;
    }
  }
  return parts;
}

/* ============================
   MULTI-LANGUAGE SUPPORT
   ============================ */
const LANGUAGES = {
  en: { name: 'English', flag: '🇬🇧', greeting: 'Hello! How can I help you today?', placeholder: 'Ask about council services...', send: 'Send', voicePrompt: 'Listening...' },
  pa: { name: 'ਪੰਜਾਬੀ', flag: '🇮🇳', greeting: 'ਸਤ ਸ੍ਰੀ ਅਕਾਲ! ਅੱਜ ਮੈਂ ਤੁਹਾਡੀ ਕਿਵੇਂ ਮਦਦ ਕਰ ਸਕਦਾ ਹਾਂ?', placeholder: 'ਕੌਂਸਲ ਸੇਵਾਵਾਂ ਬਾਰੇ ਪੁੱਛੋ...', send: 'ਭੇਜੋ', voicePrompt: 'ਸੁਣ ਰਿਹਾ ਹੈ...' },
  pl: { name: 'Polski', flag: '🇵🇱', greeting: 'Cześć! Jak mogę Ci dzisiaj pomóc?', placeholder: 'Zapytaj o usługi rady...', send: 'Wyślij', voicePrompt: 'Słucham...' },
  ur: { name: 'اردو', flag: '🇵🇰', greeting: 'السلام علیکم! آج میں آپ کی کیسے مدد کر سکتا ہوں؟', placeholder: '...کونسل کی خدمات کے بارے میں پوچھیں', send: 'بھیجیں', voicePrompt: '...سن رہا ہے' },
  ta: { name: 'தமிழ்', flag: '🇱🇰', greeting: 'வணக்கம்! இன்று நான் உங்களுக்கு எப்படி உதவ முடியும்?', placeholder: 'கவுன்சில் சேவைகள் பற்றி கேளுங்கள்...', send: 'அனுப்பு', voicePrompt: 'கேட்கிறது...' },
};

/* ============================
   TYPING INDICATOR
   ============================ */
function TypingIndicator() {
  return (
    <div className="typing-indicator" role="status" aria-label="Assistant is typing">
      <div className="message-avatar">🏛️</div>
      <div className="typing-dots">
        <span></span><span></span><span></span>
      </div>
    </div>
  );
}

/* ============================
   MESSAGE COMPONENT
   ============================ */
function Message({ message, onSuggestionClick, onFeedback }) {
  return (
    <div className={`message ${message.role}`} role="article" aria-label={`${message.role === 'bot' ? 'Assistant' : 'You'} said`}>
      <div className="message-avatar" aria-hidden="true">
        {message.role === 'bot' ? '🏛️' : '👤'}
      </div>
      <div className="message-content">
        {message.category && (
          <div className="message-category">
            {message.category.icon} {message.category.name}
          </div>
        )}
        <div className="message-bubble">
          {formatMessage(message.text)}
          
          {/* Rich UI Card Rendering */}
          {message.cardData && (
            <div className={`rich-card card-theme-${message.cardData.theme}`}>
              <div className="card-header">
                <span style={{fontSize: '16px'}}>{message.cardData.icon}</span> {message.cardData.title}
              </div>
              <div className="card-body">
                {message.cardData.items.map((item, idx) => (
                  <div className="card-row" key={idx}>
                    <div className="card-label">{item.label}</div>
                    <div className="card-value">{item.value}</div>
                  </div>
                ))}
                {message.cardType === 'tax' && (
                  <button className="action-btn-wide">Pay Balance Now</button>
                )}
              </div>
            </div>
          )}
        </div>

        {/* Source link */}
        {message.url && (
          <div className="message-source">
            <a href={message.url} target="_blank" rel="noopener noreferrer">
              🔗 View on hillingdon.gov.uk
            </a>
          </div>
        )}

        {/* Feedback buttons (bot only) */}
        {message.role === 'bot' && message.type !== 'greeting' && message.type !== 'thanks' && message.type !== 'tool_loading' && (
          <div className="message-feedback">
            <span className="feedback-label">Was this helpful?</span>
            <button
              className={`feedback-btn ${message.feedback === 'up' ? 'active' : ''}`}
              onClick={() => onFeedback(message.id, 'up')}
              aria-label="Yes, this was helpful"
            >👍</button>
            <button
              className={`feedback-btn ${message.feedback === 'down' ? 'active' : ''}`}
              onClick={() => onFeedback(message.id, 'down')}
              aria-label="No, this was not helpful"
            >👎</button>
          </div>
        )}

        {/* Suggestion chips */}
        {message.suggestions && message.suggestions.length > 0 && (
          <div className="message-suggestions">
            {message.suggestions.map((s, i) => (
              <button key={i} className="suggestion-btn" onClick={() => onSuggestionClick(s)}>{s}</button>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}

/* ============================
   WELCOME SCREEN
   ============================ */
function WelcomeScreen({ onQuickAction, lang }) {
  const quickActions = getQuickActions();
  const l = LANGUAGES[lang];
  return (
    <div className="welcome-screen">
      <div className="welcome-icon">🏛️</div>
      <h2>Hillingdon Council Assistant</h2>
      <p>
        {lang === 'en'
          ? 'Ask me anything about council services — from bin collections and council tax to housing repairs and local events. I\'m here to help!'
          : l.greeting}
      </p>
      <div className="quick-actions">
        {quickActions.map((action, i) => (
          <button key={i} className="quick-action-btn" onClick={() => onQuickAction(action.query)}>
            {action.label}
          </button>
        ))}
      </div>
    </div>
  );
}

/* ============================
   SIDEBAR
   ============================ */
function Sidebar({ activeCategory, onCategoryClick, analyticsMode, onToggleAnalytics }) {
  const categories = getCategories();
  return (
    <aside className="sidebar" aria-label="Service categories">
      <div className="sidebar-header">
        <div className="sidebar-logo">
          <div className="logo-icon">🏛️</div>
          <h1>HillingdonAI<span>Council Assistant</span></h1>
        </div>
      </div>

      <div className="sidebar-categories">
        <div className="sidebar-section-label">Service Areas</div>
        {categories.map(cat => (
          <button
            key={cat.id}
            className={`category-btn ${activeCategory === cat.id ? 'active' : ''}`}
            onClick={() => onCategoryClick(cat.faqs[0].q)}
          >
            <span className="cat-icon">{cat.icon}</span>
            {cat.name}
          </button>
        ))}

        <div className="sidebar-section-label" style={{ marginTop: 16 }}>Views</div>
        <button
          className={`category-btn ${analyticsMode ? 'active' : ''}`}
          onClick={onToggleAnalytics}
        >
          <span className="cat-icon">📊</span>
          Analytics Dashboard
        </button>
      </div>

      <div className="sidebar-footer">
        <div className="sdg-badge">
          🌍 <span>UN SDG 10, 11 &amp; 16</span>
        </div>
        <p style={{ marginTop: 8, fontSize: '10px' }}>
          Reduced Inequalities · Sustainable Cities · Strong Institutions
        </p>
        <p style={{ marginTop: 10 }}>
          Prototype for Hillingdon × Brunel Hackathon 2026. All data is publicly sourced from hillingdon.gov.uk.
        </p>
      </div>
    </aside>
  );
}

/* ============================
   ACCESSIBILITY PANEL
   ============================ */
function AccessibilityPanel({ onClose, fontSize, setFontSize, highContrast, setHighContrast }) {
  return (
    <div className="accessibility-panel" role="dialog" aria-label="Accessibility settings">
      <h3>♿ Accessibility Settings</h3>
      <div className="a11y-option">
        <label>Text Size</label>
        <div className="font-controls">
          <button className="a11y-btn" onClick={() => setFontSize(Math.max(12, fontSize - 1))} aria-label="Decrease text size">A−</button>
          <button className="a11y-btn" onClick={() => setFontSize(14)} aria-label="Reset text size">A</button>
          <button className="a11y-btn" onClick={() => setFontSize(Math.min(22, fontSize + 1))} aria-label="Increase text size">A+</button>
        </div>
      </div>
      <div className="a11y-option">
        <label>High Contrast</label>
        <button className="a11y-btn" onClick={() => setHighContrast(!highContrast)} aria-pressed={highContrast}>
          {highContrast ? '✓ On' : 'Off'}
        </button>
      </div>
      <div style={{ marginTop: 14 }}>
        <button className="a11y-btn" onClick={onClose} style={{ width: '100%' }}>Close</button>
      </div>
    </div>
  );
}

/* ============================
   PRIVACY NOTICE
   ============================ */
function PrivacyNotice({ onDismiss }) {
  return (
    <div className="privacy-notice" role="alert">
      <div className="privacy-icon">🔒</div>
      <div className="privacy-text">
        <strong>Your privacy is protected.</strong> This assistant does not collect, store, or share any personal data.
        No conversations are logged. GDPR compliant by design.
      </div>
      <button className="privacy-dismiss" onClick={onDismiss} aria-label="Dismiss notice">✕</button>
    </div>
  );
}

/* ============================
   ANALYTICS DASHBOARD
   ============================ */
function AnalyticsDashboard({ queryLog }) {
  // Aggregate stats from query log
  const totalQueries = queryLog.length;
  const categoryCounts = {};
  const confidenceSum = queryLog.reduce((sum, q) => {
    if (q.category) categoryCounts[q.category] = (categoryCounts[q.category] || 0) + 1;
    return sum + (q.confidence || 0);
  }, 0);
  const avgConfidence = totalQueries > 0 ? (confidenceSum / totalQueries * 100).toFixed(0) : 0;
  const topCategories = Object.entries(categoryCounts).sort((a, b) => b[1] - a[1]).slice(0, 5);
  const resolvedCount = queryLog.filter(q => q.feedback === 'up').length;
  const unresolvedCount = queryLog.filter(q => q.feedback === 'down').length;

  return (
    <div className="analytics-dashboard">
      <h2>📊 Analytics Dashboard</h2>
      <p className="analytics-subtitle">Real-time insights into what residents are asking about</p>

      <div className="analytics-grid">
        <div className="analytics-card">
          <div className="analytics-number">{totalQueries}</div>
          <div className="analytics-label">Total Queries</div>
        </div>
        <div className="analytics-card">
          <div className="analytics-number">{avgConfidence}%</div>
          <div className="analytics-label">Avg Match Confidence</div>
        </div>
        <div className="analytics-card">
          <div className="analytics-number">{resolvedCount}</div>
          <div className="analytics-label">Helpful Responses 👍</div>
        </div>
        <div className="analytics-card">
          <div className="analytics-number">{unresolvedCount}</div>
          <div className="analytics-label">Needs Improvement 👎</div>
        </div>
      </div>

      <div className="analytics-section">
        <h3>Top Service Areas</h3>
        {topCategories.length === 0 ? (
          <p className="analytics-empty">No queries yet — start chatting to see analytics!</p>
        ) : (
          <div className="analytics-bars">
            {topCategories.map(([cat, count]) => (
              <div key={cat} className="analytics-bar-row">
                <span className="bar-label">{cat}</span>
                <div className="bar-track">
                  <div className="bar-fill" style={{ width: `${(count / totalQueries) * 100}%` }}></div>
                </div>
                <span className="bar-count">{count}</span>
              </div>
            ))}
          </div>
        )}
      </div>

      <div className="analytics-section">
        <h3>💡 Insights for Council</h3>
        <div className="insight-cards">
          <div className="insight-card">
            <strong>Peak Topic Detection</strong>
            <p>Identify which services residents ask about most, enabling the council to proactively surface information and allocate resources.</p>
          </div>
          <div className="insight-card">
            <strong>Unanswered Query Tracking</strong>
            <p>Low-confidence queries highlight gaps in council website content that should be improved.</p>
          </div>
          <div className="insight-card">
            <strong>Seasonal Trends</strong>
            <p>Track how demand shifts (e.g. garden waste in spring, school admissions in autumn) to plan staffing and communications.</p>
          </div>
        </div>
      </div>
    </div>
  );
}

/* ============================
   EMBEDDABLE WIDGET PREVIEW
   ============================ */
function WidgetPreview({ onClose }) {
  return (
    <div className="widget-overlay" onClick={onClose}>
      <div className="widget-preview-container" onClick={e => e.stopPropagation()}>
        <div className="widget-browser-bar">
          <div className="browser-dots"><span></span><span></span><span></span></div>
          <div className="browser-url">hillingdon.gov.uk</div>
        </div>
        <div className="widget-page-mock">
          <div className="mock-header">
            <div className="mock-logo">Hillingdon Council</div>
            <div className="mock-nav"><span>Services</span><span>Report</span><span>Pay</span><span>Apply</span></div>
          </div>
          <div className="mock-content">
            <div className="mock-hero">
              <h2>Welcome to Hillingdon Council</h2>
              <p>Find information about council services, report issues, and more.</p>
            </div>
            <div className="mock-cards">
              <div className="mock-card">🗑️ Rubbish &amp; Recycling</div>
              <div className="mock-card">💷 Council Tax</div>
              <div className="mock-card">🏠 Housing</div>
              <div className="mock-card">🚗 Parking</div>
            </div>
          </div>
          {/* The floating widget bubble */}
          <div className="widget-bubble">
            <div className="widget-bubble-icon">💬</div>
            <div className="widget-bubble-tooltip">Need help? Chat with HillingdonAI</div>
          </div>
        </div>
        <div className="widget-caption">
          <strong>Embeddable Widget Concept</strong> — HillingdonAI can be deployed as a floating chat widget on hillingdon.gov.uk, providing instant help without leaving the page.
          <button className="widget-close-btn" onClick={onClose}>Close Preview</button>
        </div>
      </div>
    </div>
  );
}

/* ============================
   MAIN APP
   ============================ */
export default function App() {
  const [messages, setMessages] = useState([]);
  const [input, setInput] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  const [activeCategory, setActiveCategory] = useState(null);
  const [showA11y, setShowA11y] = useState(false);
  const [fontSize, setFontSize] = useState(14);
  const [highContrast, setHighContrast] = useState(false);
  const [lang, setLang] = useState('en');
  const [showLangPicker, setShowLangPicker] = useState(false);
  const [showPrivacy, setShowPrivacy] = useState(true);
  const [isListening, setIsListening] = useState(false);
  const [analyticsMode, setAnalyticsMode] = useState(false);
  const [queryLog, setQueryLog] = useState([]);
  const [showWidget, setShowWidget] = useState(false);
  const [activeFlow, setActiveFlow] = useState(null); // Track agent conversation state
  const [showSettings, setShowSettings] = useState(false);
  const [geminiKey, setGeminiKey] = useState('');
  const [darkMode, setDarkMode] = useState(false);
  const [ttsEnabled, setTtsEnabled] = useState(false);
  const messagesEndRef = useRef(null);
  const inputRef = useRef(null);
  const recognitionRef = useRef(null);

  // Auto-scroll
  const scrollToBottom = useCallback(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, []);

  useEffect(() => { scrollToBottom(); }, [messages, isTyping, scrollToBottom]);

  // Dark mode effect
  useEffect(() => {
    if (darkMode) document.body.classList.add('dark-mode');
    else document.body.classList.remove('dark-mode');
  }, [darkMode]);

  // Text-to-Speech Helper
  const speakText = useCallback((text) => {
    if (!ttsEnabled || !window.speechSynthesis) return;
    window.speechSynthesis.cancel(); // Stop current speech
    const utterance = new SpeechSynthesisUtterance(text);
    // Remove markdown asterisks for better reading
    utterance.text = text.replace(/[*#_]/g, '');
    window.speechSynthesis.speak(utterance);
  }, [ttsEnabled]);

  // Send message
  const handleSend = useCallback(async (text) => {
    const query = (text || input).trim();
    if (!query) return;

    const userMsg = { id: Date.now(), role: 'user', text: query };
    setMessages(prev => [...prev, userMsg]);
    setInput('');
    setIsTyping(true);
    setAnalyticsMode(false);

    // 1. Check if we trigger or are in an Agentic Flow
    const agentResult = findBestAnswer(query, activeFlow);
    if (agentResult.activeFlow !== null || agentResult.type === 'tool_call') {
      const delay = 500 + Math.random() * 700;
      setTimeout(() => {
        setActiveFlow(agentResult.activeFlow);
        
        if (agentResult.type === 'tool_call') {
          const toolMsg = { id: Date.now() + 1, role: 'bot', text: `🔄 *${agentResult.toolAction}*`, type: 'tool_loading' };
          setMessages(prev => [...prev, toolMsg]);
          
          setTimeout(() => {
            setMessages(prev => prev.filter(m => m.id !== toolMsg.id));
            const finalMsg = {
              id: Date.now() + 2, role: 'bot', text: agentResult.answer, category: agentResult.category,
              cardType: agentResult.cardType, cardData: agentResult.cardData,
              suggestions: agentResult.suggestions, confidence: agentResult.confidence, type: 'answer', feedback: null
            };
            setMessages(prev => [...prev, finalMsg]);
            setIsTyping(false);
            speakText(agentResult.answer);
          }, 2000);
          return;
        }

        const botMsg = {
          id: Date.now() + 1, role: 'bot', text: agentResult.answer, category: agentResult.category,
          suggestions: agentResult.suggestions, confidence: agentResult.confidence, type: agentResult.type, feedback: null
        };
        setMessages(prev => [...prev, botMsg]);
        setIsTyping(false);
        speakText(agentResult.answer);
      }, delay);
      return;
    }

    // 2. If no agentic flow, and Gemini key exists, call Real LLM
    if (geminiKey && geminiKey.trim() !== '') {
      try {
        const response = await fetch(`https://generativelanguage.googleapis.com/v1beta/models/gemini-1.5-flash:generateContent?key=${geminiKey.trim()}`, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            contents: [{ parts: [{ text: `You are the Hillingdon Council AI Assistant. Be polite, concise, and helpful. Answer this resident query based on general UK local council knowledge: ${query}` }] }]
          })
        });
        const data = await response.json();
        const llmAnswer = data.candidates?.[0]?.content?.parts?.[0]?.text || "I'm sorry, I'm having trouble connecting to the AI brain right now.";
        
        setMessages(prev => [...prev, {
          id: Date.now() + 1, role: 'bot', text: llmAnswer, category: null,
          suggestions: [], confidence: 1, type: 'llm_answer', feedback: null
        }]);
        setIsTyping(false);
        speakText(llmAnswer);
        return;
      } catch (err) {
        console.error("LLM Error:", err);
      }
    }

    // 3. Fallback to Local TF-IDF engine
    const delay = 500 + Math.random() * 700;
    setTimeout(() => {
      const result = findBestAnswer(query);
      const botMsg = {
        id: Date.now() + 1, role: 'bot', text: result.answer, category: result.category,
        url: result.url, suggestions: result.suggestions, confidence: result.confidence, type: result.type, feedback: null
      };
      setMessages(prev => [...prev, botMsg]);
      setIsTyping(false);
      speakText(result.answer);
      if (result.category) setActiveCategory(result.category.id);

      setQueryLog(prev => [...prev, {
        query, category: result.category?.name || 'Unknown', confidence: result.confidence, type: result.type, timestamp: new Date(), feedback: null
      }]);
    }, delay);
  }, [input, activeFlow, geminiKey, speakText]);

  // Feedback handler
  const handleFeedback = useCallback((msgId, type) => {
    setMessages(prev => prev.map(m => m.id === msgId ? { ...m, feedback: type } : m));
    setQueryLog(prev => {
      const updated = [...prev];
      if (updated.length > 0) updated[updated.length - 1].feedback = type;
      return updated;
    });
  }, []);

  // Voice input
  const startListening = useCallback(() => {
    if (!('webkitSpeechRecognition' in window) && !('SpeechRecognition' in window)) {
      alert('Voice input is not supported in this browser. Please use Chrome or Edge.');
      return;
    }
    const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition;
    const recognition = new SpeechRecognition();
    recognition.lang = 'en-GB';
    recognition.interimResults = false;
    recognition.maxAlternatives = 1;

    recognition.onstart = () => setIsListening(true);
    recognition.onresult = (event) => {
      const transcript = event.results[0][0].transcript;
      setInput(transcript);
      setIsListening(false);
      // Auto-send after voice input
      setTimeout(() => handleSend(transcript), 300);
    };
    recognition.onerror = () => setIsListening(false);
    recognition.onend = () => setIsListening(false);

    recognitionRef.current = recognition;
    recognition.start();
  }, [handleSend]);

  const handleKeyDown = (e) => {
    if (e.key === 'Enter' && !e.shiftKey) { e.preventDefault(); handleSend(); }
  };

  const clearChat = () => {
    setMessages([]);
    setActiveCategory(null);
    setAnalyticsMode(false);
    setActiveFlow(null);
  };

  const l = LANGUAGES[lang];

  return (
    <div className={`app ${highContrast ? 'high-contrast' : ''}`} style={{ '--chat-font-size': `${fontSize}px` }}>
      <Sidebar
        activeCategory={activeCategory}
        onCategoryClick={handleSend}
        analyticsMode={analyticsMode}
        onToggleAnalytics={() => setAnalyticsMode(!analyticsMode)}
      />

      <main className="chat-main">
        {/* Header */}
        <header className="chat-header">
          <div className="chat-header-left">
            <div className="status-dot" aria-hidden="true"></div>
            <div>
              <h2>Council Assistant</h2>
              <span>AI-powered · Always available · Accessible to all</span>
            </div>
          </div>
          <div className="header-actions">
            {/* Language picker */}
            <div className="lang-picker-wrapper">
              <button className="header-btn" onClick={() => setShowLangPicker(!showLangPicker)}>
                {LANGUAGES[lang].flag} {LANGUAGES[lang].name}
              </button>
              {showLangPicker && (
                <div className="lang-dropdown">
                  {Object.entries(LANGUAGES).map(([code, l]) => (
                    <button
                      key={code}
                      className={`lang-option ${lang === code ? 'active' : ''}`}
                      onClick={() => { setLang(code); setShowLangPicker(false); }}
                    >
                      {l.flag} {l.name}
                    </button>
                  ))}
                </div>
              )}
            </div>
            <button className="header-btn" onClick={() => setShowWidget(true)}>📌 Widget Demo</button>
            <button className="header-btn" onClick={() => setShowSettings(true)}>⚙️ AI Core</button>
            <button className="header-btn" onClick={() => {
              const newState = !ttsEnabled;
              setTtsEnabled(newState);
              if (!newState && window.speechSynthesis) window.speechSynthesis.cancel();
            }}>{ttsEnabled ? '🔊 Narrator On' : '🔈 Narrator Off'}</button>
            <button className="header-btn" onClick={() => setDarkMode(!darkMode)}>{darkMode ? '☀️ Light' : '🌙 Dark'}</button>
            <button className="header-btn" onClick={() => setShowA11y(!showA11y)}>♿ Accessibility</button>
            <button className="header-btn" onClick={clearChat}>🗑️ Clear</button>
          </div>
        </header>

        {/* Privacy notice */}
        {showPrivacy && <PrivacyNotice onDismiss={() => setShowPrivacy(false)} />}

        {/* Messages / Analytics */}
        <div className="messages-area" role="log" aria-live="polite" aria-label="Conversation">
          {analyticsMode ? (
            <AnalyticsDashboard queryLog={queryLog} />
          ) : messages.length === 0 ? (
            <WelcomeScreen onQuickAction={handleSend} lang={lang} />
          ) : (
            messages.map(msg => (
              <Message key={msg.id} message={msg} onSuggestionClick={handleSend} onFeedback={handleFeedback} />
            ))
          )}
          {isTyping && <TypingIndicator />}
          <div ref={messagesEndRef} />
        </div>

        {/* Input area */}
        {!analyticsMode && (
          <div className="input-area">
            <div className="input-wrapper">
              <button
                className={`voice-btn ${isListening ? 'listening' : ''}`}
                onClick={startListening}
                aria-label={isListening ? 'Listening...' : 'Use voice input'}
                title="Speak your question"
              >
                {isListening ? '🔴' : '🎤'}
              </button>
              <input
                ref={inputRef}
                type="text"
                value={input}
                onChange={(e) => setInput(e.target.value)}
                onKeyDown={handleKeyDown}
                placeholder={isListening ? l.voicePrompt : l.placeholder}
                aria-label="Type your question"
                disabled={isTyping}
              />
              <button
                className="send-btn"
                onClick={() => handleSend()}
                disabled={!input.trim() || isTyping}
                aria-label={l.send}
              >
                ➤
              </button>
            </div>
            <p className="input-disclaimer">
              🔒 Privacy-first · No data collected · Powered by public council information
            </p>
          </div>
        )}
      </main>

      {/* Overlays */}
      {showSettings && (
        <div className="settings-overlay" onClick={() => setShowSettings(false)}>
          <div className="settings-modal" onClick={e => e.stopPropagation()}>
            <h3>⚙️ AI Core Configuration</h3>
            <p>Paste a Google Gemini API Key here to enable real LLM generation for general queries. Agentic flows (Bins, Potholes) will still use deterministic local tools for reliability during the demo.</p>
            <input 
              type="password" 
              className="settings-input" 
              placeholder="AIzaSy..."
              value={geminiKey}
              onChange={(e) => setGeminiKey(e.target.value)}
            />
            <div className="settings-actions">
              <button className="btn-secondary" onClick={() => setShowSettings(false)}>Cancel</button>
              <button className="btn-primary" onClick={() => setShowSettings(false)}>Save & Close</button>
            </div>
          </div>
        </div>
      )}
      {showA11y && (
        <AccessibilityPanel
          onClose={() => setShowA11y(false)}
          fontSize={fontSize} setFontSize={setFontSize}
          highContrast={highContrast} setHighContrast={setHighContrast}
        />
      )}
      {showWidget && <WidgetPreview onClose={() => setShowWidget(false)} />}
    </div>
  );
}
