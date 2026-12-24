import { useEffect, useRef, useState } from "react";

const FORM_SCRIPT = "https://form.jotform.com/jsform/262755989244373";
const FORM_PAGE = "https://form.jotform.com/info_Doctor_info595/contact-the-oxford-wellness-doctor";

/**
 * Official Jotform script embed. The script inserts its iframe beside itself
 * and resizes that frame as the card form moves through its questions.
 */
export default function JotformEmbed() {
  const mountRef = useRef<HTMLDivElement>(null);
  const [failed, setFailed] = useState(false);

  useEffect(() => {
    const mount = mountRef.current;
    if (!mount) return;

    const script = document.createElement("script");
    script.src = FORM_SCRIPT;
    script.onerror = () => setFailed(true);
    script.async = true;
    mount.appendChild(script);

    return () => {
      mount.replaceChildren();
    };
  }, []);

  return (
    <div className="mb-10">
      <p className="mb-4 text-sm leading-relaxed text-primary" role="status">
        {failed && "The form could not load. "}
        <a href={FORM_PAGE} className="clinic-link" target="_blank" rel="noopener noreferrer">
          Open the enquiry form in a new tab
        </a>
      </p>
      <div hidden={failed} ref={mountRef} className="min-h-[640px] overflow-hidden bg-card [&_iframe]:block [&_iframe]:w-full [&_iframe]:border-0" />
    </div>
  );
}
