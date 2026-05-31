export default function Contact() {
  const email = "abhishek08diwakar@gmail.com";
  const gmailComposeUrl = `https://mail.google.com/mail/?view=cm&fs=1&to=${email}`;
  const contactLinkClass =
    "inline-flex items-center gap-2.5 px-8 py-4 rounded-lg font-mono text-[13px] tracking-[0.04em] no-underline border border-border text-text-muted transition-all duration-200 hover:bg-accent hover:text-bg hover:border-accent hover:shadow-[0_8px_32px_rgba(56,189,248,0.25)] hover:-translate-y-0.5 focus-visible:bg-accent focus-visible:text-bg focus-visible:border-accent focus-visible:outline-none focus-visible:shadow-[0_8px_32px_rgba(56,189,248,0.25)]";

  return (
    <section
      id="contact"
      className="relative z-[1] py-24 px-12 max-w-[800px] mx-auto text-center"
    >
      <div className="section-label">Get in touch</div>
      <h2 className="font-serif text-[clamp(36px,4vw,56px)] leading-[1.1] mb-5">
        Let's work
        <br />
        <em className="not-italic text-accent">together</em>
      </h2>
      <p className="text-text-muted text-[17px] mb-12 leading-[1.7]">
        Open to junior analyst roles, internships, and portfolio-worthy data projects.
        <br />
        I can help clean datasets, build dashboards, and turn analysis into concise recommendations.
      </p>

      <div className="flex justify-center gap-4 flex-wrap mb-16">
        <a
          href={gmailComposeUrl}
          target="_blank"
          rel="noopener noreferrer"
          className={contactLinkClass}
        >
          <span aria-hidden="true">&#9993;</span> Email Me
        </a>
        <a
          href="https://linkedin.com/in/abhishek-kumar-1617a9200"
          target="_blank"
          rel="noopener noreferrer"
          className={contactLinkClass}
        >
          <span aria-hidden="true">in</span> LinkedIn
        </a>
        <a
          href="https://github.com/abhishek-200309"
          target="_blank"
          rel="noopener noreferrer"
          className={contactLinkClass}
        >
          <span aria-hidden="true">GH</span> GitHub
        </a>
        <a
          href="/Abhishek.pdf"
          download="Abhishek.pdf"
          className={contactLinkClass}
        >
          <span aria-hidden="true">&darr;</span> Resume PDF
        </a>
      </div>
    </section>
  );
}
