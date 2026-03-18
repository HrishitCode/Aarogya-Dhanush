import { useState } from 'react'
import type { AccordionItem } from '../types'

type AccordionProps = {
  items: AccordionItem[]
}

export function Accordion({ items }: AccordionProps) {
  const [openId, setOpenId] = useState(items[0]?.id ?? '')

  return (
    <div className="accordion-list">
      {items.map((item) => {
        const isOpen = item.id === openId

        return (
          <article
            className={`accordion-card${isOpen ? ' accordion-card--open' : ''}`}
            id={item.id}
            key={item.id}
          >
            <button
              className="accordion-trigger"
              onClick={() => setOpenId(isOpen ? '' : item.id)}
              type="button"
            >
              <span>
                <strong>{item.title}</strong>
                {item.subtitle ? (
                  <small className="accordion-subtitle">{item.subtitle}</small>
                ) : null}
              </span>
              <span className="accordion-symbol" aria-hidden="true">
                {isOpen ? '−' : '+'}
              </span>
            </button>

            {isOpen ? (
              <div className="accordion-panel">
                <div className="accordion-copy">
                  {item.paragraphs?.map((paragraph) => (
                    <p key={paragraph}>{paragraph}</p>
                  ))}

                  {item.bullets ? (
                    <ul className="bullet-list">
                      {item.bullets.map((bullet) => (
                        <li key={bullet}>{bullet}</li>
                      ))}
                    </ul>
                  ) : null}
                </div>

                {item.image ? (
                  <div className="accordion-image-wrap">
                    <img
                      className="accordion-image"
                      src={item.image.src}
                      alt={item.image.alt}
                      loading="lazy"
                    />
                  </div>
                ) : null}
              </div>
            ) : null}
          </article>
        )
      })}
    </div>
  )
}
