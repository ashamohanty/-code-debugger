import "./DebugPanel.css";

const ERROR_COLORS = {
  Syntax: { bg: "#ff000022", border: "#f8514966", text: "#f85149" },
  Logic: { bg: "#d29922222", border: "#d2992266", text: "#d29922" },
  Runtime: { bg: "#db6d2822", border: "#db6d2866", text: "#db6d28" },
  Security: { bg: "#8957e522", border: "#8957e566", text: "#8957e5" },
  Warning: { bg: "#e3b34122", border: "#e3b34166", text: "#e3b341" },
};

export default function DebugPanel({ result, error, loading, activeTab, onTabChange, onApplyFix }) {
  if (loading) {
    return (
      <div className="debug-panel center">
        <div className="loading-animation">
          <div className="pulse-ring" />
          <span className="loading-icon">🤖</span>
        </div>
        <p className="loading-text">AI is analyzing your code...</p>
        <p className="loading-sub">Detecting errors, logic issues, and improvements</p>
      </div>
    );
  }

  if (error) {
    return (
      <div className="debug-panel center">
        <span style={{ fontSize: 40 }}>⚠️</span>
        <p style={{ color: "#f85149", marginTop: 12, fontWeight: 500 }}>{error}</p>
      </div>
    );
  }

  if (!result) {
    return (
      <div className="debug-panel center">
        <span style={{ fontSize: 48 }}>🔍</span>
        <p className="empty-title">Ready to debug</p>
        <p className="empty-sub">Paste your code in the editor and click "Debug Code"</p>
        <ul className="feature-list">
          <li>✅ Syntax & runtime error detection</li>
          <li>✅ Logic flaw analysis</li>
          <li>✅ Security vulnerability checks</li>
          <li>✅ Auto-corrected code</li>
          <li>✅ Best practice suggestions</li>
        </ul>
      </div>
    );
  }

  const errorCount = result.errors?.length || 0;
  const tabs = [
    { id: "errors", label: `Errors (${errorCount})` },
    { id: "fixed", label: "Fixed Code" },
    { id: "improvements", label: "Suggestions" },
  ];

  return (
    <div className="debug-panel">
      <div className="tabs">
        {tabs.map((tab) => (
          <button
            key={tab.id}
            className={`tab ${activeTab === tab.id ? "active" : ""}`}
            onClick={() => onTabChange(tab.id)}
          >
            {tab.label}
          </button>
        ))}
      </div>

      <div className="tab-content">
        {activeTab === "errors" && (
          <div>
            {errorCount === 0 ? (
              <div className="no-errors">
                <span>✅</span>
                <p>No errors found! Your code looks good.</p>
              </div>
            ) : (
              <>
                <p className="summary">{result.explanation}</p>
                {result.errors.map((err, i) => {
                  const colors = ERROR_COLORS[err.type] || ERROR_COLORS.Warning;
                  return (
                    <div
                      key={i}
                      className="error-card"
                      style={{ background: colors.bg, borderColor: colors.border }}
                    >
                      <div className="error-header">
                        <span className="error-type" style={{ color: colors.text }}>
                          {err.type}
                        </span>
                        {err.line && (
                          <span className="error-line">Line {err.line}</span>
                        )}
                      </div>
                      <p className="error-message">{err.message}</p>
                      <div className="error-fix">
                        <span className="fix-label">Fix:</span> {err.fix}
                      </div>
                    </div>
                  );
                })}
              </>
            )}
          </div>
        )}

        {activeTab === "fixed" && (
          <div>
            <div className="fixed-header">
              <p className="summary">{result.explanation}</p>
              <button
                className="btn-apply"
                onClick={() => onApplyFix(result.correctedCode)}
              >
                ↩ Apply to Editor
              </button>
            </div>
            <pre className="code-block">{result.correctedCode}</pre>
          </div>
        )}

        {activeTab === "improvements" && (
          <div>
            {result.improvements?.length > 0 ? (
              result.improvements.map((tip, i) => (
                <div key={i} className="improvement-card">
                  <span className="improvement-num">{i + 1}</span>
                  <p>{tip}</p>
                </div>
              ))
            ) : (
              <div className="no-errors">
                <span>👍</span>
                <p>No additional suggestions.</p>
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  );
}
