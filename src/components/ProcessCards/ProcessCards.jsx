"use client";
import "./ProcessCards.css";

import { useGSAP } from "@gsap/react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

const ProcessCards = () => {
  const processCardsData = [
    {
      index: "01",
      title: "Principios",
      image: "/images/process/process_001.jpeg",
      description:
        "Diseñamos con contención e intención. Cada decisión está moldeada por un conjunto de valores: claridad, estructura y ejecución serena.",
    },
    {
      index: "02",
      title: "Enfoque",
      image: "/images/process/process_002.jpeg",
      description:
        "Nuestro proceso es iterativo y deliberado. Priorizamos la simplicidad sobre el exceso y construimos sistemas que escalan con claridad.",
    },
    {
      index: "03",
      title: "Práctica",
      image: "/images/process/process_003.jpeg",
      description:
        "Trabajamos en la intersección del diseño y el código. Cada detalle está moldeado por la consistencia, el ritmo y la precisión serena.",
    },
    {
      index: "04",
      title: "Visión",
      image: "/images/process/process_004.jpeg",
      description:
        "Creemos que la web debe sentirse honesta y sin esfuerzo. Nuestro objetivo es crear experiencias digitales que resistan el paso del tiempo.",
    },
  ];

  useGSAP(() => {
    const processCards = document.querySelectorAll(".process-card");

    processCards.forEach((card, index) => {
      if (index < processCards.length - 1) {
        ScrollTrigger.create({
          trigger: card,
          start: "top top",
          endTrigger: processCards[processCards.length - 1],
          end: "top top",
          pin: true,
          pinSpacing: false,
          id: `card-pin-${index}`,
        });
      }

      if (index < processCards.length - 1) {
        ScrollTrigger.create({
          trigger: processCards[index + 1],
          start: "top bottom",
          end: "top top",
          onUpdate: (self) => {
            const progress = self.progress;
            const scale = 1 - progress * 0.25;
            const rotation = (index % 2 === 0 ? 5 : -5) * progress;
            const afterOpacity = progress;

            gsap.set(card, {
              scale: scale,
              rotation: rotation,
              "--after-opacity": afterOpacity,
            });
          },
        });
      }
    });
  }, []);

  return (
    <div className="process-cards">
      {processCardsData.map((cardData, index) => (
        <div key={index} className="process-card">
          <div className="process-card-index">
            <h1>{cardData.index}</h1>
          </div>
          <div className="process-card-content">
            <div className="process-card-content-wrapper">
              <h1 className="process-card-header">{cardData.title}</h1>

              <div className="process-card-img">
                <img src={cardData.image} alt="" />
              </div>

              <div className="process-card-copy">
                <div className="process-card-copy-title">
                  <p className="caps">(Sobre el estado)</p>
                </div>
                <div className="process-card-copy-description">
                  <p>{cardData.description}</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      ))}
    </div>
  );
};

export default ProcessCards;
