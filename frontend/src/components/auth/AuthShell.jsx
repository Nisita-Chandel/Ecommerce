const AuthShell = ({ title, subtitle, children, footer }) => (
  <div className="flex items-center justify-center bg-neutral-100 px-4 py-10">
    <div className="grid w-full max-w-4xl overflow-hidden rounded-2xl bg-white shadow-xl md:grid-cols-2">
      {/* LEFT PANEL (desktop only) */}
      <div className="hidden flex-col justify-end bg-gradient-to-br from-neutral-900 via-neutral-800 to-rose-900 p-10 text-white md:flex">
        <p className="text-xs uppercase tracking-[0.3em] text-white/60">New season</p>
        <p className="mt-3 text-4xl font-semibold leading-tight">
          Style that fits your everyday.
        </p>
        <p className="mt-4 text-sm text-white/70">
          Save favourites, track your orders and check out faster.
        </p>
      </div>

      {/* FORM PANEL */}
      <div className="p-6 sm:p-10">
        <h1 className="text-2xl font-semibold text-neutral-900">{title}</h1>
        <p className="mt-1 mb-8 text-sm text-neutral-500">{subtitle}</p>
        {children}
        <p className="mt-8 text-center text-sm text-neutral-600">{footer}</p>
      </div>
    </div>
  </div>
);

export default AuthShell;
