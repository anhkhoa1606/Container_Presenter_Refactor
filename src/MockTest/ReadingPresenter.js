import React from "react";

function ReadingPresenter({ questions }) {
  return (
    <div>
      {questions.length === 0 ? (
        <p>Đang tải câu hỏi...</p>
      ) : (
        questions.map((q) => <p key={q.id}>{q.text}</p>)
      )}
    </div>
  );
}

export default ReadingPresenter;