import { useState, useRef, useEffect } from 'react';
import Navbar from '../components/Navbar';
import { aiAPI } from '../api/api';
import { Send, Cpu, User } from 'lucide-react';
import toast from 'react-hot-toast';
import { motion, AnimatePresence } from 'framer-motion';

export default function AIChatPage() {
  const [messages, setMessages] = useState([
    { role: 'ai', content: 'Hi! I am FitGenie, your personal Indian fitness AI coach. I know your goals and body metrics. How can I help you today? (e.g., "Suggest a high-protein veg dinner" or "My knees hurt during squats")' }
  ]);
  const [input, setInput] = useState('');
  const [loading, setLoading] = useState(false);
  const messagesEndRef = useRef(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages, loading]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!input.trim()) return;

    const userMessage = { role: 'user', content: input };
    setMessages((prev) => [...prev, userMessage]);
    setInput('');
    setLoading(true);

    try {
      const { data } = await aiAPI.chat(userMessage.content);
      
      setMessages((prev) => [...prev, { 
        role: 'ai', 
        content: data.reply,
        isFallback: data.fallback
      }]);
    } catch (err) {
      toast.error('AI is resting right now. Ty again later!');
    } finally {
      setLoading(false);
    }
  };

  const bubbleVariants = {
    hidden: (isUser) => ({ opacity: 0, x: isUser ? 50 : -50, scale: 0.9 }),
    visible: { opacity: 1, x: 0, scale: 1, transition: { type: 'spring', stiffness: 200, damping: 20 } }
  };

  return (
    <div className="bg-blobs" style={{ minHeight: '100vh', backgroundAttachment: 'fixed' }}>
      <Navbar />
      <div className="container" style={styles.container}>
        
        <div className="text-center mb-md mt-lg">
          <h1 style={{ fontSize: '2.5rem' }}><span className="text-teal">FitGenie</span> AI Coach 🤖</h1>
          <p style={{ fontWeight: 600, color: 'var(--text-secondary)' }}>Powered by local AI (Ollama)</p>
        </div>

        <div className="card glass" style={styles.chatWrapper}>
           
           {/* Chat History */}
           <div style={styles.chatHistory}>
             <AnimatePresence>
               {messages.map((msg, idx) => {
                 const isUser = msg.role === 'user';
                 return (
                  <motion.div 
                    custom={isUser}
                    variants={bubbleVariants}
                    initial="hidden"
                    animate="visible"
                    layout
                    key={idx} 
                    style={{
                     ...styles.messageRow,
                     justifyContent: isUser ? 'flex-end' : 'flex-start'
                    }}
                  >
                     {!isUser && (
                       <div style={{...styles.avatar, background: 'var(--grad-primary)'}}><Cpu size={20} /></div>
                     )}
                     
                     <div style={{
                        ...styles.bubble,
                        background: isUser ? 'var(--grad-primary)' : 'white',
                        color: isUser ? 'white' : 'var(--text-primary)',
                        border: isUser ? 'none' : '1px solid var(--border-subtle)',
                        boxShadow: isUser ? 'var(--shadow-md)' : 'var(--shadow-sm)',
                        borderBottomRightRadius: isUser ? 4 : 20,
                        borderBottomLeftRadius: !isUser ? 4 : 20,
                     }}>
                        <div style={{ whiteSpace: 'pre-wrap', lineHeight: 1.5, fontWeight: isUser ? 600 : 500 }}>
                          {msg.content}
                        </div>
                         {msg.isFallback && (
                           <div style={{ fontSize: '0.75rem', color: 'var(--danger)', marginTop: '8px', fontWeight: 700 }}>
                             *AI temporarily unavailable, showing base plan*
                           </div>
                        )}
                     </div>

                     {isUser && (
                       <div style={{...styles.avatar, background: 'var(--bg-elevated)', border: '2px solid var(--primary-light)', color: 'var(--primary)'}}><User size={20} /></div>
                     )}
                  </motion.div>
               )})}
               
               {loading && (
                  <motion.div 
                    variants={bubbleVariants}
                    custom={false}
                    initial="hidden"
                    animate="visible"
                    style={{...styles.messageRow, justifyContent: 'flex-start'}}
                  >
                     <div style={{...styles.avatar, background: 'var(--grad-primary)'}}><Cpu size={20} /></div>
                     <div style={{...styles.bubble, background: 'white', border: '1px solid var(--border-subtle)', borderBottomLeftRadius: 4}}>
                        <div className="flex gap-sm align-center" style={{ height: '24px', alignItems: 'center' }}>
                          <span style={{fontSize: '0.9rem', color: 'var(--text-secondary)', fontWeight: 600, marginRight: '6px'}}>Thinking</span>
                          <motion.div animate={{ y: [0, -5, 0] }} transition={{ repeat: Infinity, duration: 0.6, delay: 0 }} style={styles.dot} />
                          <motion.div animate={{ y: [0, -5, 0] }} transition={{ repeat: Infinity, duration: 0.6, delay: 0.2 }} style={styles.dot} />
                          <motion.div animate={{ y: [0, -5, 0] }} transition={{ repeat: Infinity, duration: 0.6, delay: 0.4 }} style={styles.dot} />
                        </div>
                     </div>
                  </motion.div>
               )}
             </AnimatePresence>
             <div ref={messagesEndRef} />
           </div>

           {/* Input Area */}
           <form onSubmit={handleSubmit} style={styles.inputArea}>
             <input
                type="text"
                className="form-control"
                placeholder="Ask your AI coach anything..."
                value={input}
                onChange={(e) => setInput(e.target.value)}
                style={styles.input}
                disabled={loading}
             />
             <motion.button 
                whileHover={{ scale: 1.1, rotate: 10 }}
                whileTap={{ scale: 0.9 }}
                type="submit" 
                className="btn btn-primary" 
                style={styles.sendBtn} 
                disabled={loading || !input.trim()}
             >
                <Send size={20} style={{ marginLeft: '-2px', marginTop: '2px' }} />
             </motion.button>
           </form>

        </div>
      </div>
    </div>
  );
}

const styles = {
  container: {
    maxWidth: '900px',
    margin: '0 auto',
    padding: '20px',
    height: 'calc(100vh - 85px)',
    display: 'flex',
    flexDirection: 'column',
  },
  chatWrapper: {
    flex: 1,
    display: 'flex',
    flexDirection: 'column',
    overflow: 'hidden',
    padding: 0,
    marginTop: '10px',
    borderRadius: '24px',
    background: 'rgba(255, 255, 255, 0.4)'
  },
  chatHistory: {
    flex: 1,
    padding: '30px',
    overflowY: 'auto',
    display: 'flex',
    flexDirection: 'column',
    gap: '24px',
  },
  messageRow: {
    display: 'flex',
    gap: '14px',
    alignItems: 'flex-end',
  },
  bubble: {
    maxWidth: '75%',
    padding: '16px 20px',
    borderRadius: '20px',
    fontSize: '1rem',
  },
  avatar: {
    width: '40px', height: '40px',
    borderRadius: '50%',
    display: 'flex', alignItems: 'center', justifyContent: 'center',
    flexShrink: 0,
    fontSize: '1.2rem',
    color: 'white'
  },
  inputArea: {
    display: 'flex',
    padding: '20px',
    background: 'white',
    borderTop: '1px solid var(--border-subtle)',
    gap: '12px',
  },
  input: {
    background: 'var(--bg-elevated)',
    borderRadius: 'var(--radius-full)',
    paddingLeft: '24px',
    border: '2px solid transparent',
    boxShadow: 'var(--shadow-sm)'
  },
  sendBtn: {
    width: '56px', height: '56px',
    borderRadius: '50%',
    padding: 0,
    display: 'flex', alignItems:'center', justifyContent: 'center',
    flexShrink: 0,
  },
  dot: {
    width: '6px', height: '6px',
    background: 'var(--text-muted)',
    borderRadius: '50%'
  }
};
