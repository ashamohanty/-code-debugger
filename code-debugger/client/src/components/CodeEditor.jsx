import Editor from "@monaco-editor/react";

export default function CodeEditor({ code, language, onChange }) {
  // Monaco uses different language IDs for some
  const monacoLang = language === "cpp" ? "cpp"
    : language === "csharp" ? "csharp"
    : language;

  return (
    <Editor
      height="100%"
      language={monacoLang}
      value={code}
      onChange={(val) => onChange(val || "")}
      theme="vs-dark"
      options={{
        fontSize: 14,
        minimap: { enabled: false },
        scrollBeyondLastLine: false,
        wordWrap: "on",
        lineNumbers: "on",
        renderLineHighlight: "line",
        automaticLayout: true,
        tabSize: 2,
        padding: { top: 12 },
      }}
    />
  );
}
