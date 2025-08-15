import React, { useState } from 'react';

const ChatAgentWidget = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [questions, setQuestions] = useState([]);
  const [response, setResponse] = useState('');

  const handleToggle = () => {
    setIsOpen(!isOpen);
  };

  const handleQuestionSubmit = async (question) => {
    // TODO: Implement API call to send question to AI service
    const result = await fetch('/api/ai-proxy', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({ question }),
    });

    const data = await result.json();
    setResponse(data.answer); // Assuming the response contains an 'answer' field
  };

  return (
    <div className={`chat-widget ${isOpen ? 'open' : ''}`}>
      <button onClick={handleToggle} className="chat-toggle">
        Chat
      </button>
      {isOpen && (
        <div className="chat-window">
          <div className="chat-header">
            <h2>Chat with us</h2>
            <button onClick={handleToggle}>Close</button>
          </div>
          <div className="chat-body">
            {questions.map((q, index) => (
              <div key={index} className="chat-message">
                {q}
              </div>
            ))}
            {response && <div className="chat-response">{response}</div>}
          </div>
          <input
            type="text"
            placeholder="Ask a question..."
            onKeyDown={(e) => {
              if (e.key === 'Enter') {
                handleQuestionSubmit(e.target.value);
                setQuestions([...questions, e.target.value]);
                e.target.value = '';
              }
            }}
          />
        </div>
      )}
    </div>
  );
};

export default ChatAgentWidget;