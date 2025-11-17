import clsx from 'clsx';

export default function Badge({ children, variant = 'default', className }) {
  const variants = {
    default: 'bg-slate-800/80 text-slate-300 border-slate-700',
    teal: 'bg-teal-500/20 text-teal-400 border-teal-500/30',
    violet: 'bg-violet-500/20 text-violet-400 border-violet-500/30',
  };

  return (
    <span
      className={clsx(
        'inline-flex items-center px-3 py-1 rounded-full text-xs font-medium border',
        variants[variant],
        className
      )}
    >
      {children}
    </span>
  );
}
