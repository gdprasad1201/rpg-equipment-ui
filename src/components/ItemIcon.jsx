export function ItemIcon({ src, name, className = "" }) {
  return (
    <img
      className={`item-icon-img ${className}`}
      src={src}
      alt={name}
      draggable={false}
    />
  );
}
