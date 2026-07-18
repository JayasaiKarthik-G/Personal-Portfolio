import { useEffect, useState } from "react";

function useScrollSpy(ids) {
  const [activeSection, setActiveSection] = useState(ids[0]);

  useEffect(() => {
    const handleScroll = () => {
      const scrollPosition = window.scrollY + 120;

      ids.forEach((id) => {
        const section = document.getElementById(id);

        if (!section) {
          return;
        }

        const top = section.offsetTop;
        const bottom = top + section.offsetHeight;

        if (
          scrollPosition >= top &&
          scrollPosition < bottom
        ) {
          setActiveSection(id);
        }
      });
    };

    window.addEventListener("scroll", handleScroll);

    handleScroll();

    return () =>
      window.removeEventListener(
        "scroll",
        handleScroll
      );
  }, [ids]);

  return activeSection;
}

export default useScrollSpy;