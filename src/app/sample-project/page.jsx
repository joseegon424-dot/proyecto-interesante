"use client";
import "./sample-project.css";
import { useRef } from "react";

import Copy from "@/components/Copy/Copy";
import BtnLink from "@/components/BtnLink/BtnLink";

import gsap from "gsap";
import ScrollTrigger from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";

gsap.registerPlugin(ScrollTrigger);

const page = () => {
  const sampleProjectRef = useRef(null);

  useGSAP(
    () => {
      const imagesContainer = sampleProjectRef.current.querySelector(
        ".sp-images-container"
      );
      const progressContainer = sampleProjectRef.current.querySelector(
        ".sp-images-scroll-progress-container"
      );
      const counter = sampleProjectRef.current.querySelector(
        "#sp-images-scroll-counter"
      );
      const bannerImg =
        sampleProjectRef.current.querySelector(".sp-banner-img");
      const btnLinkWrapper =
        sampleProjectRef.current.querySelector(".sp-link-wrapper");

      gsap.set(bannerImg, {
        clipPath: "polygon(0% 100%, 100% 100%, 100% 100%, 0% 100%)",
      });

      gsap.to(bannerImg, {
        clipPath: "polygon(0% 100%, 100% 100%, 100% 0%, 0% 0%)",
        duration: 1,
        delay: 1,
        ease: "power4.out",
      });

      if (btnLinkWrapper) {
        gsap.set(btnLinkWrapper, { y: 30, opacity: 0 });

        ScrollTrigger.create({
          trigger: btnLinkWrapper.closest(".sp-copy-description"),
          start: "top 75%",
          once: true,
          onEnter: () => {
            gsap.to(btnLinkWrapper, {
              y: 0,
              opacity: 1,
              duration: 1,
              delay: 1,
              ease: "power4.out",
            });
          },
        });
      }

      ScrollTrigger.create({
        trigger: imagesContainer,
        start: "top bottom",
        end: "bottom top",
        onUpdate: (self) => {
          const progress = Math.round(self.progress * 100);
          counter.textContent = progress;

          const containerHeight = progressContainer.offsetHeight;

          const isMobile = window.innerWidth < 1000;
          const baseDistance = window.innerHeight + containerHeight;
          const mobileMultiplier = isMobile ? 1.25 : 1;
          const moveDistance = baseDistance * mobileMultiplier;

          gsap.to(progressContainer, {
            y: -self.progress * moveDistance,
            duration: 0.1,
            ease: "none",
          });
        },
      });

      gsap.set(progressContainer, {
        position: "fixed",
        top: "100vh",
        left: "1.5rem",
        right: "1.5rem",
        width: "calc(100% - 3rem)",
      });
    },
    { scope: sampleProjectRef }
  );

  return (
    <div className="sample-project" ref={sampleProjectRef}>
      <section className="sp-hero">
        <Copy delay={0.85}>
          <h1>Timefold 22</h1>
        </Copy>
      </section>

      <section className="sp-banner-img">
        <img src="/images/work/work_006.jpeg" alt="" />
      </section>

      <section className="sp-copy">
        <div className="sp-info">
          <div className="sp-col sp-col-lg">
            <div className="sp-tags">
              <Copy>
                <p className="sm caps mono">Dirección Creativa</p>
                <p className="sm caps mono">Diseño de Movimiento</p>
                <p className="sm caps mono">Identidad Visual</p>
              </Copy>
            </div>
          </div>
          <div className="sp-col sp-col-sm">
            <div className="sp-year">
              <Copy delay={0.15}>
                <p className="sm caps mono">2025</p>
              </Copy>
            </div>

            <div className="client">
              <Copy delay={0.3}>
                <p className="sm caps mono">Iniciativa Propia</p>
              </Copy>
            </div>
          </div>
        </div>

        <div className="sp-copy-wrapper">
          <div className="sp-col-lg">
            <div className="sp-copy-title">
              <Copy>
                <h3>Explorando el Movimiento a través del Diseño Estructurado</h3>
              </Copy>
            </div>
          </div>
          <div className="sp-col-sm">
            <div className="sp-copy-description">
              <Copy>
                <p>
                  Timefold 22 es una exploración del movimiento a través de bucles temporales en capas. Construido con un sistema de diseño modular, los visuales pulsan y se estiran para reflejar la elasticidad del tiempo en entornos digitales. El concepto adopta formas mínimas con dinámicas de alto contraste para sugerir un cambio continuo, integrando el presente en un continuo abstracto.
                </p>
                <br />
                <p>
                  Diseñado como una identidad especulativa para un sistema de marca no lineal, esta pieza funciona tanto como un experimento visual como un estímulo creativo. Cada fotograma está compuesto para resaltar el ritmo, el silencio y la distorsión, con el objetivo de evocar una tensión sutil entre el caos y el control.
                </p>
              </Copy>

              <div className="sp-link">
                <div className="sp-link-wrapper">
                  <BtnLink route="/" label="Demo en Vivo" />
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="sp-images">
        <div className="sp-images-scroll-progress-container">
          <h1 id="sp-images-scroll-counter">0</h1>
          <h1>/100</h1>
        </div>
        <div className="sp-images-container">
          <div className="sp-img">
            <img src="/images/work/work_001.jpeg" alt="" />
          </div>
          <div className="sp-img">
            <img src="/images/work/work_021.jpeg" alt="" />
          </div>
          <div className="sp-img">
            <img src="/images/work/work_003.jpeg" alt="" />
          </div>
          <div className="sp-img">
            <img src="/images/work/work_009.jpeg" alt="" />
          </div>
          <div className="sp-img">
            <img src="/images/work/work_015.jpeg" alt="" />
          </div>
          <div className="sp-img">
            <img src="/images/work/work_023.jpeg" alt="" />
          </div>
          <div className="sp-img">
            <img src="/images/work/work_024.jpeg" alt="" />
          </div>
          <div className="sp-img">
            <img src="/images/work/work_001.jpeg" alt="" />
          </div>
          <div className="sp-img">
            <img src="/images/work/work_021.jpeg" alt="" />
          </div>
          <div className="sp-img">
            <img src="/images/work/work_003.jpeg" alt="" />
          </div>
          <div className="sp-img">
            <img src="/images/work/work_009.jpeg" alt="" />
          </div>
          <div className="sp-img">
            <img src="/images/work/work_015.jpeg" alt="" />
          </div>
          <div className="sp-img">
            <img src="/images/work/work_023.jpeg" alt="" />
          </div>
          <div className="sp-img">
            <img src="/images/work/work_024.jpeg" alt="" />
          </div>
        </div>
      </section>

      <section className="sp-next-project">
        <div className="sp-next-project-copy">
          <Copy>
            <p className="sm">(Más Proyectos)</p>
          </Copy>
          <div className="sp-next-project-names">
            <Copy>
              <h1>Hidden Signal</h1>
            </Copy>
          </div>
        </div>
      </section>
    </div>
  );
};

export default page;
