 // Dropdown.jsx
export default function Dropdown({
  currencies = [],
  selected = "",
  onChange = () => {},
  title = "",
}) {
  // create a safe id from title (fallback to a short random id if title is empty)
  const idBase = title.replace(/[^a-z0-9]/gi, "").toLowerCase() || Math.random().toString(36).slice(2, 7);
  const id = `select-${idBase}`;

  return (
    <>
      <label htmlFor={id}>{title}</label>
      <div>
        <select
          id={id}
          value={selected ?? ""}
          onChange={(e) => onChange(e.target.value)}
        >
          {/* If currencies haven't loaded yet show a placeholder option */}
          {(!currencies || currencies.length === 0) ? (
            <option value="">{selected || "Loading..."}</option>
          ) : (
            currencies.map((curr) => (
              <option value={curr} key={curr}>
                {curr}
              </option>
            ))
          )}
        </select>
      </div>
    </>
  );
}