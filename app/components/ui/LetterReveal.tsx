interface LetterRevealProps {
  text: string;
  delay?: number;
  step?: number;
  className?: string;
}

export default function LetterReveal({
  text,
  delay = 0,
  step = 40,
  className = "reveal-letter",
}: LetterRevealProps) {
  return (
    <span aria-label={text}>
      {Array.from(text).map((char, index) =>
        char === " " ? (
          " "
        ) : (
          <span
            key={`${char}-${index}`}
            aria-hidden="true"
            className={className}
            style={{ animationDelay: `${delay + index * step}ms` }}
          >
            {char}
          </span>
        ),
      )}
    </span>
  );
}
