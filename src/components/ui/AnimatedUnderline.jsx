// Highlighted words in a heading: plain brand colour, no decoration.
export default function AnimatedUnderline({ children, className = "" }) {
  return <span className={`text-brand ${className}`}>{children}</span>;
}
