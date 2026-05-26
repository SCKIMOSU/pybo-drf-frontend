import { useEffect, useState } from "react";

function App() {
  const [questions, setQuestions] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    fetch("http://127.0.0.1:8010/api/v1/questions/")
      .then(res => {
        if (!res.ok) throw new Error(`HTTP ${res.status}`);
        return res.json();
      })
      .then(data => {
        setQuestions(data);
        setLoading(false);
      })
      .catch(err => {
        setError(err.message);
        setLoading(false);
      });
  }, []);

  if (loading) return <p>로딩 중...</p>;
  if (error)   return <p style={{color: "red"}}>오류: {error}</p>;

  return (
    <div style={{ maxWidth: 720, margin: "2rem auto", fontFamily: "sans-serif" }}>
      <h1>pybo 질문 목록 (React)</h1>
      <p style={{ color: "#666" }}>총 {questions.length}개</p>
      <ul style={{ listStyle: "none", padding: 0 }}>
        {questions.map(q => (
          <li key={q.id} style={{
            padding: "12px",
            borderBottom: "1px solid #eee"
          }}>
            <h3 style={{ margin: "0 0 4px" }}>{q.subject}</h3>
            <p style={{ margin: "4px 0", color: "#444" }}>{q.content}</p>
            <small style={{ color: "#999" }}>
              {q.author} · {new Date(q.create_date).toLocaleString("ko-KR")}
            </small>
          </li>
        ))}
      </ul>
    </div>
  );
}

export default App;
