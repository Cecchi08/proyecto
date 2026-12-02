import React, { useEffect, useRef } from 'react';
import { Icon } from '../UI/Icon';

export function PhoneChat({ messages, statusText, isTyping, scenarioSummary }) {
  const bodyRef = useRef(null);

  useEffect(() => {
    if (bodyRef.current) {
      bodyRef.current.scrollTop = bodyRef.current.scrollHeight;
    }
  }, [messages.length, isTyping]);

  return (
    <div className="phone" aria-label="Conversación simulada">
      <div className="phone-head">
        <div className="phone-avatar">
          <Icon name="whatsapp" size={18} />
        </div>
        <div>
          <strong>Empresa de Internet (demo)</strong>
          <span>{statusText}</span>
        </div>
      </div>

      <div className="phone-body" ref={bodyRef} aria-live="polite">
        {messages.length === 0 ? (
          <div className="chat-empty">
            <p><strong>Escenario listo</strong></p>
            <p style={{ marginTop: 6 }}>{scenarioSummary}</p>
            <p style={{ marginTop: 8, opacity: 0.8 }}>Presioná <em>Reproducir</em> o <em>Siguiente paso</em> para comenzar.</p>
          </div>
        ) : (
          <>
            {messages.map((m, idx) => (
              <div key={idx} className={`bubble ${m.who}`}>
                {m.who === 'bot' && <span className="b-who">Asistente virtual</span>}
                {m.who === 'op' && <span className="b-who">Operador humano</span>}
                <span>{m.text}</span>
                <span className="b-meta">{m.time}</span>
              </div>
            ))}
            {isTyping && (
              <div className="bubble bot typing" aria-label="Procesando respuesta">
                <span className="typing-dots">
                  <i /><i /><i />
                </span>
              </div>
            )}
          </>
        )}
      </div>

      <div className="phone-input">
        <span>Simulación · los mensajes son de ejemplo</span>
        <Icon name="send" size={16} />
      </div>
    </div>
  );
}

