import { useEffect, useRef } from "react";

const ScrollReveal = ({ children, className = "" }) => {
  const ref = useRef();

  useEffect(() => {
    const observer = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add("show");
        }
      });
    });

    observer.observe(ref.current);
  }, []);

  return (
    <div ref={ref} className={`${className} view`}>
      {children}
    </div>
  );
};

export default ScrollReveal;
