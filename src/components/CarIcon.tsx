type CarIconProps = {
  color: string;
  className?: string;
};

function CarIcon({ className = '', color }: CarIconProps) {
  return (
    <svg className={className} viewBox="0 0 120 48" role="img" aria-label="Car">
      <path
        d="M20 31h5l7-15c2-4 6-6 11-6h30c5 0 9 2 12 6l10 15h5c5 0 9 4 9 9v2H11v-2c0-5 4-9 9-9Z"
        fill={color}
      />
      <path d="M38 17h16v13H30l6-10c1-2 1-3 2-3Zm22 0h14c2 0 4 1 5 3l7 10H60V17Z" fill="#f6fbff" />
      <path d="M10 39h100v5H10z" fill="#20242c" opacity="0.18" />
      <circle cx="35" cy="39" r="8" fill="#1f2937" />
      <circle cx="35" cy="39" r="3" fill="#d9e2ec" />
      <circle cx="87" cy="39" r="8" fill="#1f2937" />
      <circle cx="87" cy="39" r="3" fill="#d9e2ec" />
    </svg>
  );
}

export default CarIcon;
