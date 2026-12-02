import React, { useState, useMemo } from 'react';
import { GLOSSARY } from '../../data/projectData';
import { Icon } from '../UI/Icon';
import { TechBlock } from '../UI/TechBlock';

function normalize(str) {
  return str.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '');
}

export function GlossaryList() {
  const [query, setQuery] = useState('');
  const [openTerms, setOpenTerms] = useState(() => new Set(['n8n']));

  const filtered = useMemo(() => {
    const q = normalize(query.trim());
    if (!q) return GLOSSARY;
    return GLOSSARY.filter((item) =>
      normalize(item.term).includes(q) ||
      normalize(item.analogy).includes(q) ||
      normalize(item.simple).includes(q) ||
      normalize(item.project).includes(q)
    );
  }, [query]);

  const toggleTerm = (term) => {
    setOpenTerms((prev) => {
      const next = new Set(prev);
      if (next.has(term)) next.delete(term);
      else next.add(term);
      return next;
    });
  };

  return (
    <>
      <div className="search-box">
        <Icon name="search" size={18} />
        <input
          type="search"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder="Buscar un término (por ejemplo: webhook)"
          aria-label="Buscar en el glosario"
        />
      </div>

      {filtered.length === 0 ? (
        <p className="empty-msg">No se encontraron términos con esa búsqueda.</p>
      ) : (
        <div className="glossary">
          {filtered.map((item) => {
            const isOpen = openTerms.has(item.term);
            return (
              <article key={item.term} className={`gcard${isOpen ? ' open' : ''}`}>
                <button
                  type="button"
                  className="gcard-head"
                  aria-expanded={isOpen}
                  onClick={() => toggleTerm(item.term)}
                >
                  <span className="gcard-ico">
                    <Icon name={item.icon} size={20} />
                  </span>
                  <h3>{item.term}</h3>
                  <span className="gcard-chev">
                    <Icon name="next" size={18} />
                  </span>
                </button>

                <p className="gcard-analogy">{item.analogy}</p>

                <div className="gcard-more">
                  <div>
                    <div className="gm-inner">
                      <div className="gm-item">
                        <b>En palabras simples</b>
                        {item.simple}
                      </div>
                      <div className="gm-item">
                        <b>Cómo aparece en este proyecto</b>
                        {item.project}
                      </div>
                      <TechBlock>{item.tech}</TechBlock>
                    </div>
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      )}
    </>
  );
}

