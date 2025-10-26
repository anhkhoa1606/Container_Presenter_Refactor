import React, { useState, useEffect } from "react";
import ReadingPresenter from "./ReadingPresenter";

function ReadingContainer() {
  const [questions, setQuestions] = useState([]);

  useEffect(() => {
    fetch("/mock/reading.json")
      .then((res) => res.json())
      .then((data) => setQuestions(data))
      .catch(() => console.error("Không thể tải dữ liệu"));
  }, []);

  return <ReadingPresenter questions={questions} />;
}

export default ReadingContainer;