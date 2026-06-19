import { useState } from 'react';

const FAQS = {
  transfer: 'To transfer money, go to Dashboard and open the Transfer Money page.',
  password: 'Use the Signup page to create an account and choose a new password.',
  support: 'For demo support, contact your college project guide or the presentation team.',
};

function Chatbot() {
  const [open, setOpen] = useState(false);
  const [message, setMessage] = useState('');
  const [replies, setReplies] = useState([
    { from: 'bot', text: 'Hi, I am your banking assistant. Ask me about transfer, password, or support.' },
  ]);

  const handleSend = () => {
    if (!message.trim()) {
      return;
    }

    const userText = message.trim();
    const replyKey = Object.keys(FAQS).find((key) => userText.toLowerCase().includes(key));

    setReplies((currentReplies) => [
      ...currentReplies,
      { from: 'user', text: userText },
      {
        from: 'bot',
        text: replyKey ? FAQS[replyKey] : 'I can help with transfer money, reset password, or support.',
      },
    ]);
    setMessage('');
  };

  return (
    <div className="chatbot-wrap">
      <button className="chatbot-toggle" type="button" onClick={() => setOpen(!open)}>
        {open ? 'Close Help' : 'Help Chat'}
      </button>

      {open && (
        <div className="chatbot-panel">
          <div className="chatbot-messages">
            {replies.map((item, index) => (
              <div key={`${item.from}-${index}`} className={`chatbot-message ${item.from}`}>
                {item.text}
              </div>
            ))}
          </div>

          <div className="chatbot-input-row">
            <input
              type="text"
              value={message}
              onChange={(event) => setMessage(event.target.value)}
              placeholder="Ask a question..."
            />
            <button className="primary-button small" type="button" onClick={handleSend}>
              Send
            </button>
          </div>
        </div>
      )}
    </div>
  );
}

export default Chatbot;
