function getInitials(name = "") {
  const parts = name
    .trim()
    .split(/\s+/)
    .filter(Boolean)
    .slice(0, 2);

  if (!parts.length) {
    return "?";
  }

  return parts.map((part) => part[0].toUpperCase()).join("");
}

function Avatar({
  name,
  src,
  className = "h-12 w-12 rounded-2xl",
  textClassName = "text-sm",
}) {
  if (src) {
    return <img src={src} alt={name} className={`${className} object-cover`} />;
  }

  return (
    <div
      aria-label={name}
      title={name}
      className={`${className} flex items-center justify-center bg-gradient-to-br from-brand-600 to-brand-800 font-bold text-white`}
    >
      <span className={textClassName}>{getInitials(name)}</span>
    </div>
  );
}

export default Avatar;
