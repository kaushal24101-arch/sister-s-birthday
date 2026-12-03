const ITEMS = [["top", "🎂", "Top"], ["stats", "📊", "Stats"], ["awards", "🏆", "Awards"], ["gallery", "📸", "Photos"],
  ["memes", "😂", "Memes"], ["gift", "🎁", "Gift"], ["letter", "💌", "Letter"], ["finale", "🎉", "Finale"]];

export default function Dock() {
  return (
    <nav className="dock" aria-label="Sections">
      {ITEMS.map(([id, e, label]) => (
        <button key={id} title={label} aria-label={label}
          onClick={() => document.getElementById(id)?.scrollIntoView({ behavior: "smooth" })}>{e}</button>
      ))}
    </nav>
  );
}
