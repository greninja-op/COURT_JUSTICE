/* ═══ Legal Assistant — Azure Glass Theme ═══ */
import { useState, useRef, useEffect } from 'react';
import { Box, Typography } from '@mui/material';
import {
  Send as SendIcon,
  SmartToy as BotIcon,
  Person as PersonIcon,
} from '@mui/icons-material';
import api from '../../api/axios';
import { C, G, FF, MONO, GlassCard, PageWrapper, SectionHeader } from './civilianTheme';

export default function LegalAssistant() {
  const [messages, setMessages] = useState([
    { role: 'assistant', content: "Hello! I'm your legal assistant. I can help you understand which laws apply to your situation. How can I assist you today?" },
  ]);
  const [input, setInput] = useState('');
  const [loading, setLoading] = useState(false);
  const endRef = useRef(null);

  useEffect(() => { endRef.current?.scrollIntoView({ behavior: 'smooth' }); }, [messages]);

  const handleSend = async () => {
    if (!input.trim() || loading) return;
    const userMsg = { role: 'user', content: input };
    setMessages(prev => [...prev, userMsg]);
    setInput('');
    setLoading(true);
    try {
      const response = await api.post('/ai/chat', { message: input, conversation_history: messages });
      setMessages(prev => [...prev, { role: 'assistant', content: response.data.response, sources: response.data.sources }]);
    } catch {
      setMessages(prev => [...prev, { role: 'assistant', content: 'Sorry, I encountered an error. Please try again.', error: true }]);
    } finally {
      setLoading(false);
    }
  };

  const handleKey = (e) => { if (e.key === 'Enter' && !e.shiftKey) { e.preventDefault(); handleSend(); } };

  return (
    <PageWrapper>
      <SectionHeader label="AI Powered" title="Legal Assistant" />
      <Typography sx={{ fontFamily: FF, fontSize: '0.82rem', color: C.text2, mt: -2, mb: 3 }}>
        Ask questions about Indian laws and get guidance on your legal situation
      </Typography>

      <GlassCard sx={{ height: 'calc(100vh - 300px)', display: 'flex', flexDirection: 'column', p: 0, overflow: 'hidden' }} hover={false} delay={0.1}>
        {/* Messages */}
        <Box sx={{ flex: 1, overflow: 'auto', p: 3 }}>
          {messages.map((msg, i) => (
            <Box key={i} sx={{
              display: 'flex', justifyContent: msg.role === 'user' ? 'flex-end' : 'flex-start',
              mb: 2.5, animation: `jFadeUp 0.3s ease both ${i * 0.05}s`,
            }}>
              <Box sx={{ display: 'flex', alignItems: 'flex-start', gap: 1.5, maxWidth: '80%' }}>
                {msg.role === 'assistant' && (
                  <Box sx={{ width: 36, height: 36, borderRadius: '10px', background: G.primary, display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }}>
                    <BotIcon sx={{ fontSize: 18, color: '#fff' }} />
                  </Box>
                )}
                <Box>
                  <GlassCard sx={{
                    p: 2.5, borderRadius: msg.role === 'user' ? '16px 16px 4px 16px' : '16px 16px 16px 4px',
                    background: msg.role === 'user' ? `${C.p2}18` : C.glass,
                    border: `1px solid ${msg.role === 'user' ? `${C.p2}30` : C.glassB}`,
                    ...(msg.error && { borderColor: `${C.red}30`, background: `${C.red}08` }),
                  }} hover={false}>
                    <Typography sx={{ fontFamily: FF, fontSize: '0.85rem', color: C.text, lineHeight: 1.7, whiteSpace: 'pre-wrap' }}>
                      {msg.content}
                    </Typography>
                  </GlassCard>
                  {msg.sources && msg.sources.length > 0 && (
                    <Box sx={{ display: 'flex', gap: 0.8, mt: 1, flexWrap: 'wrap' }}>
                      {msg.sources.map((src, idx) => (
                        <Box key={idx} sx={{
                          fontFamily: MONO, fontSize: '0.62rem', fontWeight: 600,
                          color: C.p2, bgcolor: `${C.p2}12`, border: `1px solid ${C.p2}25`,
                          px: 1, py: 0.3, borderRadius: '6px',
                        }}>
                          {src}
                        </Box>
                      ))}
                    </Box>
                  )}
                </Box>
                {msg.role === 'user' && (
                  <Box sx={{ width: 36, height: 36, borderRadius: '10px', background: G.cool, display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }}>
                    <PersonIcon sx={{ fontSize: 18, color: '#fff' }} />
                  </Box>
                )}
              </Box>
            </Box>
          ))}

          {/* Typing Indicator */}
          {loading && (
            <Box sx={{ display: 'flex', alignItems: 'center', gap: 1.5, mb: 2 }}>
              <Box sx={{ width: 36, height: 36, borderRadius: '10px', background: G.primary, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                <BotIcon sx={{ fontSize: 18, color: '#fff' }} />
              </Box>
              <GlassCard sx={{ px: 2.5, py: 1.5 }} hover={false}>
                <Box sx={{ display: 'flex', gap: 0.6 }}>
                  {[0, 1, 2].map(d => (
                    <Box key={d} sx={{ width: 8, height: 8, borderRadius: '50%', bgcolor: C.p2, animation: 'jPulse 1.2s ease-in-out infinite', animationDelay: `${d * 0.2}s` }} />
                  ))}
                </Box>
              </GlassCard>
            </Box>
          )}
          <div ref={endRef} />
        </Box>

        {/* Input */}
        <Box sx={{ borderTop: `1px solid ${C.glassB}`, p: 2, display: 'flex', gap: 1.5, alignItems: 'flex-end' }}>
          <Box component="textarea" rows={1} placeholder="Ask about laws, case types, procedures..."
            value={input} onChange={(e) => setInput(e.target.value)} onKeyDown={handleKey} disabled={loading}
            sx={{
              flex: 1, fontFamily: FF, fontSize: '0.85rem', color: C.text,
              bgcolor: C.surface, border: `1px solid ${C.glassB}`, borderRadius: '14px',
              p: '12px 16px', outline: 'none', resize: 'none', maxHeight: 120,
              transition: 'border-color 0.2s',
              '&:focus': { borderColor: C.p2 },
              '&::placeholder': { color: C.text3 },
              '&:disabled': { opacity: 0.5 },
            }} />
          <Box onClick={handleSend}
            sx={{
              width: 44, height: 44, borderRadius: '14px',
              background: !input.trim() || loading ? C.glass : G.primary,
              display: 'flex', alignItems: 'center', justifyContent: 'center',
              cursor: !input.trim() || loading ? 'not-allowed' : 'pointer',
              opacity: !input.trim() || loading ? 0.4 : 1,
              transition: 'all 0.2s', flexShrink: 0,
              '&:hover': (!input.trim() || loading) ? {} : { transform: 'translateY(-1px)', boxShadow: `0 4px 16px ${C.p1}40` },
            }}>
            <SendIcon sx={{ fontSize: 20, color: '#fff' }} />
          </Box>
        </Box>
      </GlassCard>

      {/* Disclaimer */}
      <Box sx={{ mt: 2 }}>
        <Typography sx={{ fontFamily: FF, fontSize: '0.72rem', color: C.text3 }}>
          ⚠️ This is AI-generated guidance. Always consult a qualified lawyer for legal advice.
        </Typography>
      </Box>
    </PageWrapper>
  );
}
