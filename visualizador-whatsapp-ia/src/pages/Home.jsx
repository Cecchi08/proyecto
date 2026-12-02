import React from 'react';
import { Icon } from '../components/UI/Icon';
import { Badge } from '../components/UI/Badge';
import { OverviewDiagram } from '../components/Overview/OverviewDiagram';

export function Home({ onNavigate }) {
  return (
    <section className="section" aria-labelledby="t-inicio">
      <div className="hero">
        <div className="hero-text">
          <span className="eyebrow">
            <Icon name="info" size={14} /> Prototipo explicativo · Conversaciones y datos ficticios
          </span>
          <h1 id="t-inicio">Automatización inteligente de atención al cliente</h1>
          <p className="lead">
            Un sistema que recibe consultas por WhatsApp, interpreta las necesidades de los clientes,
            responde automáticamente cuando es seguro hacerlo y deriva los casos necesarios a un operador.
          </p>
          <div className="hero-actions">
            <button type="button" className="btn btn-primary" onClick={() => onNavigate('flujo')}>
              <Icon name="play" /> Comenzar recorrido
            </button>
            <button type="button" className="btn btn-ghost" onClick={() => onNavigate('simulador')}>
              <Icon name="chat" /> Ir al simulador
            </button>
          </div>
        </div>

        <div className="hero-compare">
          <div className="compare-col">
            <div className="compare-head">
              <Icon name="users" /> Hoy
            </div>
            <ul>
              <li>WhatsApp Business es uno de los principales canales.</li>
              <li>Más de 1000 clientes.</li>
              <li>Gran parte de las consultas se responden a mano.</li>
            </ul>
          </div>
          <div className="compare-arrow">
            <Icon name="arrowRight" size={22} />
          </div>
          <div className="compare-col compare-goal">
            <div className="compare-head">
              <Icon name="target" /> Lo que se busca
            </div>
            <ul>
              <li>Resolver solas las consultas rutinarias.</li>
              <li>Reducir la carga del equipo.</li>
              <li>Que las personas atiendan lo complejo y delicado.</li>
            </ul>
          </div>
        </div>
      </div>

      <div className="block">
        <div className="block-head">
          <h2>Los protagonistas del sistema</h2>
          <p>Hacé clic en cada componente para ver qué papel cumple. Los puntos en movimiento representan mensajes.</p>
        </div>
        <OverviewDiagram />
      </div>

      <div className="block">
        <div className="principles">
          <div className="principle">
            <div className="principle-ico c-success">
              <Icon name="checkCircle" size={22} />
            </div>
            <h3>Responde solo lo seguro</h3>
            <p>Contesta automáticamente únicamente cuando la consulta es simple y tiene información aprobada.</p>
          </div>
          <div className="principle">
            <div className="principle-ico c-operador">
              <Icon name="headset" size={22} />
            </div>
            <h3>Deriva cuando hace falta</h3>
            <p>Ante dudas, reclamos o temas delicados, pasa el caso a una persona con un resumen.</p>
          </div>
          <div className="principle">
            <div className="principle-ico c-db">
              <Icon name="clipboard" size={22} />
            </div>
            <h3>Registra todo</h3>
            <p>Cada conversación queda registrada para poder revisarla y mejorar el servicio.</p>
          </div>
        </div>
      </div>

      <div className="callout callout-info">
        <Icon name="info" size={20} />
        <div>
          <strong>Cómo usar esta presentación.</strong>{' '}
          Avanzá con las flechas de la barra superior o con las teclas ← →. Activá <em>Detalle técnico</em> para ver qué sucede internamente.
          Las etiquetas <Badge status="confirmado" /> <Badge status="propuesto" /> <Badge status="pendiente" /> indican el grado de definición de cada parte.
        </div>
      </div>
    </section>
  );
}

