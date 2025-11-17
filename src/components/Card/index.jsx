import clsx from 'clsx';

export default function Card({ children, className, glass = true }) {
  return (
    <div
      className={clsx(
        'rounded-2xl p-6 transition-all duration-300',
        glass && 'glass-effect',
        className
      )}
    >
      {children}
    </div>
  );
}
