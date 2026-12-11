import type { ReactNode } from 'react';

/**
 * Visible placeholder for content the client still has to confirm (brief rule:
 * never invent facts). Search the code for `<Todo` before launch.
 */
export function Todo({ children, className = '' }: { children: ReactNode; className?: string }) {
  return (
    <span
      data-todo=""
      className={`inline-flex items-center gap-1.5 border border-dashed border-current px-2 py-0.5 text-[0.8em] font-medium ${className}`}
    >
      <span className="font-display font-semibold tracking-wider">TODO</span>
      {children}
    </span>
  );
}
