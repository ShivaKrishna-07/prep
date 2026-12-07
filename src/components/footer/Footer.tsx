
function Footer() {
  const getCurrentYear = () => new Date().getFullYear();

  return (
    <footer className="w-full border-t border-line bg-card/60 backdrop-blur-sm">
      <div className="mx-auto max-w-6xl pt-10 sm:pt-14 px-5 md:px-8 pb-8">
        <div className="grid grid-cols-1 gap-8 lg:grid-cols-2 lg:gap-4">
          <div className="text-center lg:text-left">
            <div className="flex h-10 items-center justify-center lg:justify-start gap-2.5 text-foreground font-extrabold text-2xl tracking-[-0.045em]">
              <span
                aria-hidden
                className="flex h-8 w-8 items-center justify-center rounded-[8px] bg-primary text-primary-foreground text-[1.15rem] leading-none tracking-[-0.04em]"
              >
                P
              </span>
              <span>
                Prep <span className="text-foreground">.</span>
              </span>
            </div>
            <p className="mt-4 text-center text-muted lg:text-left lg:text-[1.05rem] leading-relaxed max-w-md mx-auto lg:mx-0">
              Prep is a one-stop platform for all your exam preparation needs –
              notes, syllabus, PYQs, and results in one place.
            </p>
          </div>
        </div>
        <div className="mt-10 pt-6 border-t border-line text-center lg:text-left">
          <p className="text-sm text-faint mx-auto lg:mx-0">
            © Prep {getCurrentYear()} All rights reserved
          </p>
        </div>
      </div>
    </footer>
  );
}

export default Footer;
