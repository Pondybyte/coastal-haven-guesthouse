"use client";

import Image from "next/image";
import { useEffect, useState } from "react";
import Icon from "./Icon";

const photographs = [
  {
    src: "https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?auto=format&fit=crop&w=1200&q=85",
    alt: "Sunlit, thoughtfully layered interiors in warm natural tones",
    label: "A slower kind of morning",
    className: "gallery-item--large",
  },
  {
    src: "https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?auto=format&fit=crop&w=1000&q=85",
    alt: "Quiet contemporary guesthouse living space with natural textures",
    label: "Rooms to settle into",
    className: "",
  },
  {
    src: "https://images.unsplash.com/photo-1600566753086-00f18fb6b3ea?auto=format&fit=crop&w=1000&q=85",
    alt: "A calm courtyard with leafy tropical greenery",
    label: "Somewhere to pause",
    className: "",
  },
  {
    src: "https://images.unsplash.com/photo-1511818966892-d7d671e672a2?auto=format&fit=crop&w=1200&q=85",
    alt: "Puducherry's streetscape framed by historic architecture",
    label: "The town, at your pace",
    className: "gallery-item--wide",
  },
  {
    src: "https://images.unsplash.com/photo-1500375592092-40eb2168fd21?auto=format&fit=crop&w=1200&q=85",
    alt: "Soft waves rolling onto a quiet tropical shoreline",
    label: "The sea, a little closer",
    className: "gallery-item--wide",
  },
];

export default function Gallery() {
  const [activeImage, setActiveImage] = useState(null);

  useEffect(() => {
    if (activeImage === null) return;
    const closeOnEscape = (event) => {
      if (event.key === "Escape") setActiveImage(null);
    };
    document.body.classList.add("dialog-open");
    window.addEventListener("keydown", closeOnEscape);
    return () => {
      document.body.classList.remove("dialog-open");
      window.removeEventListener("keydown", closeOnEscape);
    };
  }, [activeImage]);

  return (
    <>
      <div className="gallery-grid">
        {photographs.map((photo, index) => (
          <button
            type="button"
            key={photo.src}
            className={`gallery-item ${photo.className}`}
            onClick={() => setActiveImage(index)}
            aria-label={`View image: ${photo.label}`}
          >
            <Image src={photo.src} alt={photo.alt} fill sizes="(max-width: 700px) 100vw, (max-width: 1024px) 50vw, 33vw" />
            <span className="gallery-item__caption"><span>{photo.label}</span><Icon name="plus" size={18} /></span>
          </button>
        ))}
      </div>
      {activeImage !== null && (
        <div className="lightbox" role="dialog" aria-modal="true" aria-label="Gallery image" onClick={() => setActiveImage(null)}>
          <button className="lightbox__close" type="button" aria-label="Close image" onClick={() => setActiveImage(null)}>
            <Icon name="close" size={24} />
          </button>
          <div className="lightbox__image" onClick={(event) => event.stopPropagation()}>
            <Image src={photographs[activeImage].src} alt={photographs[activeImage].alt} fill sizes="100vw" priority />
            <p>{photographs[activeImage].label}</p>
          </div>
        </div>
      )}
    </>
  );
}
