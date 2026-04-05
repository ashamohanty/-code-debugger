import { useState } from "react";
import axios from "axios";
import CodeEditor from "./components/CodeEditor.jsx";
import DebugPanel from "./components/DebugPanel.jsx";
import LanguageSelector from "./components/LanguageSelector.jsx";
import "./App.css";

export default function App() {
  const [code, setCode] = useState("// Paste your code here and click Debug\n");
  const [language, setLanguage] = useState("javascript");
  const [result, setResult] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const [activeTab, setActiveTab] = useState("errors");

  const handleDebug = async () => {
    if (!code.trim()) return;
    setLoading(true);
    setError(null);
    setResult(null);
    try {
      const { data } = await axios.post("/api/debug", { code, language });
      setResult(data);
      setActiveTab("errors");
    } catch (err) {
      setError(err.response?.data?.error || "Something went wrong. Is the server running?");
    } finally {
      setLoading(false);
    }
  };

  const handleClear = () => {
    setCode("");
    setResult(null);
    setError(null);
  };

  return (
    <div className="app">
      <header className="header">
        <div className="header-left">
          <span className="logo">⚡</span>
          <h1>AI Code Debugger</h1>
          <span className="badge">Powered by Gemini</span>
        </div>
        <div className="header-right">
          <LanguageSelector language={language} onChange={setLanguage} />
          <button className="btn btn-secondary" onClick={handleClear}>Clear</button>
          <button className="btn btn-primary" onClick={handleDebug} disabled={loading}>
            {loading ? (
              <><span className="spinner" /> Analyzing...</>
            ) : (
              <><span>🔍</span> Debug Code</>
            )}
          </button>
        </div>
      </header>

      <main className="main">
        <div className="editor-pane">
          <div className="pane-header">
            <span>Editor</span>
            <span className="line-count">{code.split("\n").length} lines</span>
          </div>
          <CodeEditor code={code} language={language} onChange={setCode} />
        </div>

        <div className="result-pane">
          <DebugPanel
            result={result}
            error={error}
            loading={loading}
            activeTab={activeTab}
            onTabChange={setActiveTab}
            onApplyFix={setCode}
          />
        </div>
      </main>
    </div>
  );
}
