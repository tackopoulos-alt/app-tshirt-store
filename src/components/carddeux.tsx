import React from "react";
import type { ListCardsType } from "../data/type";

export default function CardDeux({ card }: { card: ListCardsType }) {
  return (
    <div className="space-y-3">
      <div className="relative">
        <img
          src={card.image}
          className="h-100 w-full object-cover"
          alt={card.name}
        />
        <span className="absolute top-2 left-2 bg-white text-gray-500 rounded-2xl px-2 py-1 text-sm font-semibold">
          -{card.pourcent}%
        </span>
      </div>
      <h5 className="font-medium">{card.category}</h5>
      <h3 className="text-2xl font-semibold">{card.name}</h3>
      <p className="text-xl font-medium">{card.price}</p>

      <div className="flex gap-2 mt-2">
        {card.size.map((size) => (
          <button
            key={size}
            className="border cursor-pointer border-gray-500 px-2 py-1 rounded"
          >
            {size.toUpperCase()}
          </button>
        ))}
      </div>
    </div>
  );
}
