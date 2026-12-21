export default function SectionIndex({
  index,
  label,
  surface = "dark",
  className = "",
}) {
  const indexColor =
    surface === "light" ? "text-cobalt-600" : "text-cobalt-400";
  const labelColor =
    surface === "light" ? "text-[#354657]" : "text-[#E6EEF6]/90";

  return (
    <p
      className={`inline-flex items-center gap-2 font-mono text-xs font-medium uppercase tracking-[0.14em] ${className}`}
    >
      {index && <span className={indexColor}>{index}</span>}
      {index && label && (
        <span aria-hidden="true" className={labelColor}>
          /
        </span>
      )}
      {label && <span className={labelColor}>{label}</span>}
    </p>
  );
}
