import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

function FloatingMakeupScene() {
  const sceneRef = useRef(null);
  const brushRef = useRef(null);
  const compactRef = useRef(null);
  const lipstickRef = useRef(null);

  useEffect(() => {
    const scene = sceneRef.current;
    const brush = brushRef.current;
    const compact = compactRef.current;
    const lipstick = lipstickRef.current;

    if (!scene || !brush || !compact || !lipstick) return;

    const isTouch =
      window.matchMedia("(hover: none), (pointer: coarse)").matches;

    const reduceMotion =
      window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    if (reduceMotion) {
      gsap.set([brush, compact, lipstick], {
        opacity: 1,
        clearProps: "x,y,rotation,rotationX,rotationY,scale",
      });

      return;
    }

    const ctx = gsap.context(() => {
      // --------------------------------
      // ENTRY REVEAL
      // --------------------------------

      gsap.fromTo(
        brush,
        {
          opacity: 0,
          x: -90,
          y: -35,
          scale: 0.82,
          rotation: -35,
        },
        {
          opacity: 1,
          x: 0,
          y: 0,
          scale: 1,
          rotation: -22,
          duration: 1.25,
          ease: "power3.out",
          scrollTrigger: {
            trigger: scene,
            start: "top 82%",
          },
        }
      );

      gsap.fromTo(
        compact,
        {
          opacity: 0,
          y: 70,
          scale: 0.82,
          rotation: -12,
        },
        {
          opacity: 1,
          y: 0,
          scale: 1,
          rotation: -5,
          duration: 1.35,
          ease: "power3.out",
          scrollTrigger: {
            trigger: scene,
            start: "top 82%",
          },
        }
      );

      gsap.fromTo(
        lipstick,
        {
          opacity: 0,
          x: 95,
          y: 65,
          scale: 0.82,
          rotation: 30,
        },
        {
          opacity: 1,
          x: 0,
          y: 0,
          scale: 1,
          rotation: 18,
          duration: 1.25,
          ease: "power3.out",
          scrollTrigger: {
            trigger: scene,
            start: "top 82%",
          },
        }
      );

      // --------------------------------
      // IDLE FLOAT — DESKTOP ONLY
      // --------------------------------

      if (!isTouch) {
        gsap.to(brush, {
          y: -20,
          rotation: -18,
          duration: 3.8,
          ease: "sine.inOut",
          repeat: -1,
          yoyo: true,
        });

        gsap.to(compact, {
          y: 14,
          rotation: -2,
          duration: 4.8,
          ease: "sine.inOut",
          repeat: -1,
          yoyo: true,
        });

        gsap.to(lipstick, {
          y: -28,
          rotation: 22,
          duration: 3.3,
          ease: "sine.inOut",
          repeat: -1,
          yoyo: true,
        });
      }

      // --------------------------------
      // SCROLL-BASED DEPTH
      // Works on desktop + mobile
      // --------------------------------

      gsap.to(brush, {
        xPercent: isTouch ? 8 : 14,
        yPercent: isTouch ? 12 : 18,
        rotation: isTouch ? -10 : -4,
        scale: isTouch ? 1.04 : 1.08,
        ease: "none",
        scrollTrigger: {
          trigger: scene,
          start: "top bottom",
          end: "bottom top",
          scrub: isTouch ? 0.7 : 1,
        },
      });

      gsap.to(compact, {
        xPercent: isTouch ? -3 : -7,
        yPercent: isTouch ? -2 : -4,
        rotation: isTouch ? 1 : 4,
        scale: isTouch ? 0.98 : 0.96,
        ease: "none",
        scrollTrigger: {
          trigger: scene,
          start: "top bottom",
          end: "bottom top",
          scrub: isTouch ? 0.9 : 1.4,
        },
      });

      gsap.to(lipstick, {
        xPercent: isTouch ? -12 : -20,
        yPercent: isTouch ? -10 : -16,
        rotation: isTouch ? 10 : 5,
        scale: isTouch ? 1.07 : 1.13,
        ease: "none",
        scrollTrigger: {
          trigger: scene,
          start: "top bottom",
          end: "bottom top",
          scrub: isTouch ? 0.6 : 0.85,
        },
      });

      gsap.to(".floating-makeup__ring--one", {
        rotation: 24,
        scale: 1.06,
        ease: "none",
        scrollTrigger: {
          trigger: scene,
          start: "top bottom",
          end: "bottom top",
          scrub: 1.5,
        },
      });

      gsap.to(".floating-makeup__ring--two", {
        rotation: -18,
        scale: 0.96,
        ease: "none",
        scrollTrigger: {
          trigger: scene,
          start: "top bottom",
          end: "bottom top",
          scrub: 1.8,
        },
      });

      gsap.to(".floating-makeup__glow--one", {
        xPercent: 16,
        yPercent: 8,
        scale: 1.15,
        ease: "none",
        scrollTrigger: {
          trigger: scene,
          start: "top bottom",
          end: "bottom top",
          scrub: 2,
        },
      });

      gsap.to(".floating-makeup__glow--two", {
        xPercent: -14,
        yPercent: -7,
        scale: 1.1,
        ease: "none",
        scrollTrigger: {
          trigger: scene,
          start: "top bottom",
          end: "bottom top",
          scrub: 2,
        },
      });
    }, scene);

    // --------------------------------
    // MOUSE PARALLAX — DESKTOP ONLY
    // --------------------------------

    let handleMouseMove;
    let handleMouseLeave;

    if (!isTouch) {
      handleMouseMove = (event) => {
        const rect = scene.getBoundingClientRect();

        const x =
          (event.clientX - rect.left) / rect.width - 0.5;

        const y =
          (event.clientY - rect.top) / rect.height - 0.5;

        gsap.to(brush, {
          x: x * 55,
          y: y * 35,
          rotationY: x * 14,
          rotationX: -y * 10,
          duration: 0.8,
          ease: "power3.out",
          overwrite: "auto",
        });

        gsap.to(compact, {
          x: x * 22,
          y: y * 15,
          rotationY: x * 7,
          rotationX: -y * 5,
          duration: 1,
          ease: "power3.out",
          overwrite: "auto",
        });

        gsap.to(lipstick, {
          x: x * 75,
          y: y * 48,
          rotationY: x * 18,
          rotationX: -y * 13,
          duration: 0.7,
          ease: "power3.out",
          overwrite: "auto",
        });
      };

      handleMouseLeave = () => {
        gsap.to([brush, compact, lipstick], {
          x: 0,
          y: 0,
          rotationX: 0,
          rotationY: 0,
          duration: 1,
          ease: "power3.out",
          overwrite: "auto",
        });
      };

      scene.addEventListener("mousemove", handleMouseMove);
      scene.addEventListener("mouseleave", handleMouseLeave);
    }

    return () => {
      if (handleMouseMove) {
        scene.removeEventListener("mousemove", handleMouseMove);
      }

      if (handleMouseLeave) {
        scene.removeEventListener("mouseleave", handleMouseLeave);
      }

      ctx.revert();
    };
  }, []);

  return (
    <div className="floating-makeup" ref={sceneRef}>
      <div className="floating-makeup__glow floating-makeup__glow--one" />
      <div className="floating-makeup__glow floating-makeup__glow--two" />

      <div className="floating-makeup__ring floating-makeup__ring--one" />
      <div className="floating-makeup__ring floating-makeup__ring--two" />

      <img
        ref={compactRef}
        src="/images/makeup/compact.png"
        alt="ÉLAN luxury makeup compact"
        className="floating-makeup__item floating-makeup__compact"
      />

      <img
        ref={brushRef}
        src="/images/makeup/brush.png"
        alt="ÉLAN luxury makeup brush"
        className="floating-makeup__item floating-makeup__brush"
      />

      <img
        ref={lipstickRef}
        src="/images/makeup/lipstick.png"
        alt="ÉLAN luxury lip product"
        className="floating-makeup__item floating-makeup__lipstick"
      />

      <div className="floating-makeup__caption">
        <span>ÉLAN OBJECT STUDY</span>
        <small>Beauty in motion / 01</small>
      </div>
    </div>
  );
}

export default FloatingMakeupScene;