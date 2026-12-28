import React, { useState } from 'react';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import { IconButton } from './IconButton';
import './DocketPrimitives.css';

export interface CarouselProps {
  slides: React.ReactNode[];
  initialIndex?: number;
}

export const Carousel: React.FC<CarouselProps> = ({ slides, initialIndex = 0 }) => {
  const [index, setIndex] = useState(initialIndex);
  if (slides.length === 0) return null;

  const prev = () => setIndex(i => (i === 0 ? slides.length - 1 : i - 1));
  const next = () => setIndex(i => (i === slides.length - 1 ? 0 : i + 1));

  return (
    <div className="dk-carousel">
      <div className="dk-carousel__viewport">{slides[index]}</div>
      {slides.length > 1 && (
        <div className="dk-carousel__controls">
          <IconButton variant="outline" aria-label="Previous slide" onClick={prev}>
            <ChevronLeft size={16} />
          </IconButton>
          <div className="dk-carousel__dots" role="tablist" aria-label="Slide indicators">
            {slides.map((_, i) => (
              <button
                key={i}
                type="button"
                aria-label={`Go to slide ${i + 1}`}
                aria-selected={i === index}
                className={`dk-carousel__dot ${i === index ? 'is-active' : ''}`}
                onClick={() => setIndex(i)}
              />
            ))}
          </div>
          <IconButton variant="outline" aria-label="Next slide" onClick={next}>
            <ChevronRight size={16} />
          </IconButton>
        </div>
      )}
    </div>
  );
};
