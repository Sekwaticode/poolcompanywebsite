import type { CSSProperties, ReactNode } from "react";
import { cn } from "@/lib/utils";

import "./round-corner-cards.css";

export type RoundCornerCard = {
  title: string;
  description: string;
  icon: ReactNode;
  /** Colour of the top half and the button. */
  color: string;
  link: { label: string; href: string };
};

type RoundCornerCardsProps = {
  cards: RoundCornerCard[];
  className?: string;
};

export function RoundCornerCards({ cards, className }: RoundCornerCardsProps) {
  return (
    <ul className={cn("flex flex-wrap justify-center gap-6", className)}>
      {cards.map((card) => (
        <li key={card.title} className="rc-card" style={{ "--rc-color": card.color } as CSSProperties}>
          <div className="rc-card__icon" aria-hidden="true">
            {card.icon}
          </div>
          <div className="rc-card__content">
            <div className="rc-card__text">
              <h3>{card.title}</h3>
              <p>{card.description}</p>
              <a href={card.link.href}>{card.link.label}</a>
            </div>
          </div>
        </li>
      ))}
    </ul>
  );
}
