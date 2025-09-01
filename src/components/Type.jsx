import { useEffect, useRef } from "react";
import TypeIt from "typeit";

const Typewriter = () => {
  const typewriterRef = useRef(null);
  const typewriterRef2 = useRef(null);

  useEffect(() => {
    new TypeIt(typewriterRef.current, {
      speed: 50,
      startDelay: 500,
      cursorChar: "|",
      afterComplete: function (instance) {
        instance.destroy();
      }
    })
      .type("Hi, I'm Pedro Ortiz")
      .pause(500)
      // .delete(9)
      // .type("creativo.")
      .go();

    new TypeIt(typewriterRef2.current, {
      speed: 50,
      startDelay: 2000,
      cursorChar: "|",
      afterComplete: function (instance) {
        instance.destroy();
      }
    })
      .type("Front End Developer")
      .pause(500)
      // .delete(9)
      // .type("creativo.")
      .go();
  }, []);

  return <div className="text-xl font-bold text-center">
    <p ref={typewriterRef} className="font-sora text-4xl font-bold tracking-wide md:text-5xl animate-fade-up duration-300"></p>
    <p ref={typewriterRef2} className="text-xs font-light tracking-wide md:text-sm duration-300"></p>
  </div>;
};

export default Typewriter;
