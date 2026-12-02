import React, { useState, useRef, useEffect } from 'react';
import { Icon } from '../UI/Icon';

const SAMPLE_CLIENT_MSGS = [
  'Hola, ¿cuál es el horario de atención?',
  '¿Me podrías confirmar si ya se registró mi pago?',
  'Sigo esperando una respuesta por mi conexión.'
];

const INITIAL_MESSAGES = [
  { who: 'sys', text: 'Conversación de demostración iniciada.' }
];

export function OperatorTakeover() {
  const [humanControl, setHumanControl] = useState(false);
  const [messages, setMessages] = useState(INITIAL_MESSAGES);
  const [sampleIdx, setSampleIdx] = useState(0);
  const chatRef = useRef(null);

  useEffect(() => {
    if (chatRef.current) {
      chatRef.current.scrollTop = chatRef.current.scrollHeight;
    }
  }, [messages.length]);

  const handleToggle = () => {
    const next = !humanControl;
    setHumanControl(next);
    setMessages((prev) => [
      ...prev,
      {
        who: 'sys',
        text: next
          ? 'Un operador tomó el control. La automatización quedó en pausa para este chat.'
          : 'El operador devolvió la conversación al asistente automático.'
      }
    ]);
  };

  const handleSendSample = () => {
    const text = SAMPLE_CLIENT_MSGS[sampleIdx % SAMPLE_CLIENT_MSGS.length];
    setSampleIdx((i) => i + 1);

    if (humanControl) {
      setMessages((prev) => [
        ...prev,
        { who: 'client', text },
        { who: 'sys', text: 'IA en pausa: el mensaje se registró y se entregó directo al operador.' },
        { who: 'op', text: 'Hola, recibí tu mensaje. Lo estoy revisando personalmente.' }
      ]);
    } else {
      setMessages((prev) => [
        ...prev,
        { who: 'client', text },
        {
          who: 'bot',
          text: text.includes('horario')
            ? 'Nuestro horario de atención es de lunes a viernes de 8 a 20 h (dato de ejemplo).'
            : 'Esta consulta requiere revisión de una persona. Te comunico con un operador.'
        }
      ]);
    }
  };

  const handleReset = () => {
    setHumanControl(false);
    setMessages(INITIAL_MESSAGES);
    setSampleIdx(0);
  };

  return (
    <div className="block">
      <div className="block-head">
        <h2>El operador puede tomar el control</h2>
        <p>Cuando una persona interviene, el sistema se hace a un lado. Probalo: activá el control humano y enviá un mensaje de prueba.</p>
      </div>

      <div className="takeover">
        <div className="card takeover-controls">
          <div className="takeover-switch">
            <div>
              <div className="mini-label">¿Quién atiende la conversación?</div>
              <strong>{humanControl ? 'Operador humano (control activo)' : 'El asistente automático'}</strong>
            </div>
            <button
              type="button"
              className="switch"
              role="switch"
              aria-checked={humanControl}
              aria-label="Operador toma el control"
              onClick={handleToggle}
            >
              <span />
            </button>
          </div>

          <p className="takeover-hint">
            {humanControl
              ? 'La automatización está pausada en este chat. Los mensajes del cliente van directo al operador y la IA no responde.'
              : 'La IA responde las consultas simples y deriva el resto.'}
          </p>

          <div className="btn-group">
            <button type="button" className="btn btn-primary" onClick={handleSendSample}>
              <Icon name="send" /><span>Simular mensaje del cliente</span>
            </button>
            <button type="button" className="btn btn-ghost" onClick={handleReset}>
              <Icon name="restart" /><span>Reiniciar</span>
            </button>
          </div>
        </div>

        <div className="card takeover-chat">
          <div className={`takeover-banner${humanControl ? ' human' : ''}`}>
            <Icon name={humanControl ? 'headset' : 'sparkle'} size={16} />
            {humanControl ? 'Control humano activo · IA en pausa' : 'Automatización activa'}
          </div>
          <div className="mini-chat" ref={chatRef} aria-live="polite">
            {messages.map((m, idx) => (
              <div key={idx} className={`bubble ${m.who}`}>
                {m.who === 'bot' && <span className="b-who">Asistente virtual</span>}
                {m.who === 'op' && <span className="b-who">Operador humano</span>}
                <span>{m.text}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

