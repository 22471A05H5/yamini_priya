import { useEffect, useMemo, useState } from "react";

type TerminalBioProps = {
  className?: string;
};

const TerminalBio = ({ className = "" }: TerminalBioProps) => {
  const payload = useMemo(
    () =>
      JSON.stringify(
        {
          name: "Yamini Priya Yarramsetti",
          role: "Full Stack Developer",
          focus: ["scalable backends", "fluid UIs", "cloud solutions"],
          location: "India",
          contact: {
            email: "yamini.priya@email.com",
            github: "https://github.com/yamini",
          },
        },
        null,
        2,
      ),
    [],
  );

  const [printed, setPrinted] = useState(0);

  useEffect(() => {
    setPrinted(0);
    const id = window.setInterval(() => {
      setPrinted((p) => {
        if (p >= payload.length) {
          window.clearInterval(id);
          return p;
        }
        return p + 2;
      });
    }, 14);

    return () => window.clearInterval(id);
  }, [payload]);

  return (
    <div className={`terminal ${className}`}>
      <div className="terminal__top">
        <div className="terminal__dots">
          <span className="terminal__dot terminal__dot--red" />
          <span className="terminal__dot terminal__dot--yellow" />
          <span className="terminal__dot terminal__dot--green" />
        </div>
        <div className="terminal__title">bio.json</div>
      </div>
      <pre className="terminal__body">
        <code>
          {payload.slice(0, printed)}
          <span className="terminal__caret" />
        </code>
      </pre>
    </div>
  );
};

export default TerminalBio;
