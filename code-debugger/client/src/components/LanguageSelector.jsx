const LANGUAGES = [
  "javascript", "typescript", "python", "java", "c", "cpp",
  "csharp", "go", "rust", "php", "ruby", "swift", "kotlin", "sql", "html", "css"
];

export default function LanguageSelector({ language, onChange }) {
  return (
    <select
      value={language}
      onChange={(e) => onChange(e.target.value)}
      style={{
        background: "#21262d",
        color: "#e6edf3",
        border: "1px solid #30363d",
        borderRadius: "6px",
        padding: "6px 10px",
        fontSize: "13px",
        cursor: "pointer",
      }}
    >
      {LANGUAGES.map((lang) => (
        <option key={lang} value={lang}>
          {lang.charAt(0).toUpperCase() + lang.slice(1)}
        </option>
      ))}
    </select>
  );
}
