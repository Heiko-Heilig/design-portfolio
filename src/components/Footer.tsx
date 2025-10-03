export function Footer() {
  return (
    <footer className="w-full border-t border-black/10 dark:border-white/10 mt-12">
      <div className="mx-auto max-w-6xl px-6 sm:px-8 py-8 text-sm flex flex-col sm:flex-row items-center justify-between gap-4">
        <p className="text-black/70 dark:text-white/70">
          © {new Date().getFullYear()} Heiko Polinski. All rights reserved.
        </p>
        <div className="flex items-center gap-4">
          <a
            className="hover:underline underline-offset-4"
            href="#"
            aria-label="LinkedIn"
          >
            LinkedIn
          </a>
          <a
            className="hover:underline underline-offset-4"
            href="#"
            aria-label="Email"
          >
            Email
          </a>
        </div>
      </div>
    </footer>
  );
}


