// import "./Analyzer.css";

// export default function Analyzer({
//   url,
//   setUrl,
//   loading,
//   result,
//   checkPhishing,
// }) {
//   return (
    
//     <section className="analyzer-section">
//   <div className="analyzer-card">
//     <h2>🔍 Check Website Security</h2>
//     <p>Paste a website URL to detect phishing or malicious sites.</p>

//     <div className="input-row">
//       <input
//         type="text"
//         placeholder="https://example.com"
//         value={url}
//         onChange={(e) => setUrl(e.target.value)}
//       />
//       <button onClick={checkPhishing}>
//         {loading ? "Checking..." : "Analyze"}
//       </button>
//     </div>

//     {result && <div className="result-box">{result}</div>}
//   </div>
// </section>

//   );
// }
import "./Analyzer.css";

export default function Analyzer({ url, setUrl, loading, result, checkPhishing }) {
  return (
    <section className="analyzer-section">
      <div className="analyzer-card">
        <h2>🔍 Check Website Security</h2>
        <p>Paste a website URL to detect phishing or malicious sites.</p>

        <div className="input-row">
          <input
            type="text"
            placeholder="https://example.com"
            value={url}
            onChange={(e) => setUrl(e.target.value)}
          />
          <button onClick={checkPhishing} disabled={loading}>
            {loading ? "Checking..." : "Analyze"}
          </button>
        </div>

        {result && (
          <div className={`result-box ${result.status?.includes("SAFE") ? "safe" : "danger"}`}>
            <p><strong>Status:</strong> {result.status}</p>
            {result.risk !== undefined && <p><strong>Risk Score:</strong> {result.risk}</p>}
            {result.gemini_report && (
              <div>
                <strong>AI Analysis:</strong>
                <p className="gemini-report">{result.gemini_report}</p>
              </div>
            )}
          </div>
        )}
      </div>
    </section>
  );
}
