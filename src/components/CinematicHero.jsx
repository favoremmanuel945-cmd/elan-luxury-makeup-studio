import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

const DESKTOP_FRAME_COUNT = 180;
const MOBILE_FRAME_COUNT = 120;

function CinematicHero() {
  const sectionRef = useRef(null);
  const canvasRef = useRef(null);

  useEffect(() => {
    const section = sectionRef.current;
    const canvas = canvasRef.current;

    if (!section || !canvas) return;

    const context = canvas.getContext("2d", {
      alpha: false,
    });

    const isMobile = window.matchMedia(
      "(max-width: 768px)"
    ).matches;

    const frameCount = isMobile
      ? MOBILE_FRAME_COUNT
      : DESKTOP_FRAME_COUNT;

    const frameFolder = isMobile
      ? "/frames/hero-mobile"
      : "/frames/hero";

    const frameExtension = ".jpg";

    const frameState = {
      frame: 0,
    };

    const imageCache = new Map();

    const maxCachedFrames = isMobile ? 32 : 48;

    const getFramePath = (index) => {
      const frameNumber = String(
        index + 1
      ).padStart(4, "0");

      return `${frameFolder}/frame-${frameNumber}${frameExtension}`;
    };

    const trimCache = (currentFrame) => {
      if (imageCache.size <= maxCachedFrames) {
        return;
      }

      const keys = Array.from(
        imageCache.keys()
      );

      const sorted = keys.sort(
        (a, b) =>
          Math.abs(b - currentFrame) -
          Math.abs(a - currentFrame)
      );

      while (
        imageCache.size >
        maxCachedFrames
      ) {
        const frameToDelete =
          sorted.shift();

        if (frameToDelete === undefined) {
          break;
        }

        imageCache.delete(
          frameToDelete
        );
      }
    };

    const loadFrame = (
      frameIndex,
      callback
    ) => {
      const safeIndex = Math.max(
        0,
        Math.min(
          frameIndex,
          frameCount - 1
        )
      );

      const cached =
        imageCache.get(safeIndex);

      if (cached?.loaded) {
        callback?.(cached.image);
        return;
      }

      if (cached?.loading) {
        return;
      }

      const image = new Image();

      image.decoding = "async";

      imageCache.set(safeIndex, {
        image,
        loading: true,
        loaded: false,
      });

      image.onload = () => {
        imageCache.set(safeIndex, {
          image,
          loading: false,
          loaded: true,
        });

        callback?.(image);

        trimCache(
          Math.round(
            frameState.frame
          )
        );
      };

      image.src =
        getFramePath(safeIndex);
    };

    const findNearestLoadedFrame = (
      requestedFrame
    ) => {
      if (
        imageCache.get(requestedFrame)
          ?.loaded
      ) {
        return imageCache.get(
          requestedFrame
        ).image;
      }

      for (
        let distance = 1;
        distance < 12;
        distance += 1
      ) {
        const previous =
          requestedFrame - distance;

        const next =
          requestedFrame + distance;

        if (
          previous >= 0 &&
          imageCache.get(previous)
            ?.loaded
        ) {
          return imageCache.get(
            previous
          ).image;
        }

        if (
          next < frameCount &&
          imageCache.get(next)
            ?.loaded
        ) {
          return imageCache.get(
            next
          ).image;
        }
      }

      return null;
    };

    const drawImageCover = (
      image
    ) => {
      if (
        !image ||
        !image.naturalWidth
      ) {
        return;
      }

      const width =
        window.innerWidth;

      const height =
        window.innerHeight;

      context.clearRect(
        0,
        0,
        width,
        height
      );

      const imageRatio =
        image.naturalWidth /
        image.naturalHeight;

      const screenRatio =
        width / height;

      let drawWidth;
      let drawHeight;
      let x;
      let y;

      if (
        imageRatio >
        screenRatio
      ) {
        drawHeight = height;

        drawWidth =
          drawHeight *
          imageRatio;

        x =
          (width -
            drawWidth) /
          2;

        y = 0;
      } else {
        drawWidth = width;

        drawHeight =
          drawWidth /
          imageRatio;

        x = 0;

        y =
          (height -
            drawHeight) /
          2;
      }

      context.drawImage(
        image,
        x,
        y,
        drawWidth,
        drawHeight
      );
    };

    const preloadAround = (
      frameIndex
    ) => {
      const radius = isMobile
        ? 4
        : 6;

      for (
        let offset = -radius;
        offset <= radius;
        offset += 1
      ) {
        loadFrame(
          frameIndex + offset
        );
      }
    };

    const renderFrame = (
      frameIndex
    ) => {
      const safeFrame =
        Math.max(
          0,
          Math.min(
            Math.round(
              frameIndex
            ),
            frameCount - 1
          )
        );

      const exact =
        imageCache.get(
          safeFrame
        );

      if (exact?.loaded) {
        drawImageCover(
          exact.image
        );
      } else {
        loadFrame(
          safeFrame,
          (image) => {
            drawImageCover(
              image
            );
          }
        );

        const nearest =
          findNearestLoadedFrame(
            safeFrame
          );

        if (nearest) {
          drawImageCover(
            nearest
          );
        }
      }

      preloadAround(
        safeFrame
      );
    };

    const resizeCanvas = () => {
      const dpr = isMobile
        ? Math.min(
            window.devicePixelRatio ||
              1,
            1.5
          )
        : Math.min(
            window.devicePixelRatio ||
              1,
            2
          );

      canvas.width =
        Math.round(
          window.innerWidth *
            dpr
        );

      canvas.height =
        Math.round(
          window.innerHeight *
            dpr
        );

      canvas.style.width =
        `${window.innerWidth}px`;

      canvas.style.height =
        `${window.innerHeight}px`;

      context.setTransform(
        dpr,
        0,
        0,
        dpr,
        0,
        0
      );

      renderFrame(
        frameState.frame
      );
    };

    loadFrame(0, (image) => {
      drawImageCover(image);

      section.classList.add(
        "cinematic-hero--ready"
      );

      for (
        let i = 1;
        i <= 7;
        i += 1
      ) {
        loadFrame(i);
      }
    });

    resizeCanvas();

    window.addEventListener(
      "resize",
      resizeCanvas
    );

    const ctx =
      gsap.context(() => {
        gsap.to(frameState, {
          frame:
            frameCount - 1,

          ease: "none",

          scrollTrigger: {
            trigger: section,

            start: "top top",

            end: isMobile
              ? "+=2400"
              : "+=3200",

            scrub: isMobile
              ? 0.5
              : 0.7,

            pin: true,

            anticipatePin: 1,

            invalidateOnRefresh:
              true,

            onUpdate: () => {
              renderFrame(
                frameState.frame
              );
            },
          },
        });

        gsap.to(
          ".cinematic-hero__overlay",
          {
            opacity: 0,

            ease: "none",

            scrollTrigger: {
              trigger: section,

              start:
                "top top",

              end: isMobile
                ? "+=650"
                : "+=900",

              scrub: true,
            },
          }
        );

        gsap.fromTo(
          ".cinematic-hero__end-copy",
          {
            opacity: 0,
            y: 40,
          },
          {
            opacity: 1,
            y: 0,

            ease: "none",

            scrollTrigger: {
              trigger: section,

              start: isMobile
                ? "top+=1800 top"
                : "top+=2500 top",

              end: isMobile
                ? "top+=2300 top"
                : "top+=3100 top",

              scrub: true,
            },
          }
        );
      }, section);

    return () => {
      window.removeEventListener(
        "resize",
        resizeCanvas
      );

      ctx.revert();

      imageCache.clear();
    };
  }, []);

  return (
    <section
      className="cinematic-hero"
      ref={sectionRef}
    >
      <canvas
        ref={canvasRef}
        className="cinematic-hero__canvas"
        aria-hidden="true"
      />

      <div className="cinematic-hero__shade" />

      <div className="cinematic-hero__overlay">
        <p className="cinematic-hero__eyebrow">
          ÉLAN BEAUTY STUDIO
        </p>

        <h1 className="cinematic-hero__title">
          <span>BEAUTY</span>
          <em>without</em>
          <span>LIMITS.</span>
        </h1>

        <p className="cinematic-hero__copy">
          Bespoke beauty experiences
          shaped with precision,
          intention and an obsession
          with detail.
        </p>

        <div className="cinematic-hero__scroll">
          <span>
            Scroll to transform
          </span>
          <div />
        </div>
      </div>

      <div className="cinematic-hero__end-copy">
        <p>
          The Élan Philosophy
        </p>

        <h2>
          Artistry,
          <br />
          <em>refined.</em>
        </h2>
      </div>
    </section>
  );
}

export default CinematicHero;