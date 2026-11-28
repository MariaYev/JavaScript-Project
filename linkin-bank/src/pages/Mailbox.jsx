
import { useState } from 'react';
import './mailbox.css';

function Mailbox() {
  const [messages, setMessages] = useState([
    {
      id: 1,
      sender: 'Linkin Bank',
      subject: 'Welcome to Linkin Bank',
      date: '28 Nov 2026',
      text: 'Welcome to Linkin Bank! Thank you for choosing our banking services.',
      unread: true,
    },
    {
      id: 2,
      sender: 'Linkin Bank Support',
      subject: 'Account Information',
      date: '26 Nov 2026',
      text: 'Your account information is available in your personal dashboard.',
      unread: true,
    },
    {
      id: 3,
      sender: 'Linkin Bank',
      subject: 'Monthly Statement',
      date: '20 Nov 2026',
      text: 'Your monthly account statement is ready. You can review your recent transactions in your account.',
      unread: false,
    },
  ]);

  const [selectedMessage, setSelectedMessage] = useState(null);

  const handleOpenMessage = (message) => {
    setSelectedMessage(message);

    setMessages((previousMessages) =>
      previousMessages.map((item) =>
        item.id === message.id
          ? { ...item, unread: false }
          : item
      )
    );
  };

  const handleDeleteMessage = (id) => {
    setMessages((previousMessages) =>
      previousMessages.filter((message) => message.id !== id)
    );

    if (selectedMessage?.id === id) {
      setSelectedMessage(null);
    }
  };

  return (
    <main className="mailbox-page">
      <header className="mailbox-header">
        <h1>Mailbox</h1>
        <p>Your messages and notifications</p>
      </header>

      <section className="mailbox-container">
        <div className="message-list">
          <h2>Inbox</h2>

          {messages.length > 0 ? (
            messages.map((message) => (
              <div
                className={`message-item ${
                  message.unread ? 'unread' : ''
                } ${
                  selectedMessage?.id === message.id ? 'selected' : ''
                }`}
                key={message.id}
                onClick={() => handleOpenMessage(message)}
              >
                <div className="message-info">
                  <strong>{message.sender}</strong>
                  <span>{message.subject}</span>
                  <small>{message.date}</small>
                </div>

                <button
                  className="delete-message"
                  onClick={(event) => {
                    event.stopPropagation();
                    handleDeleteMessage(message.id);
                  }}
                  aria-label={`Delete ${message.subject}`}
                >
                  ×
                </button>
              </div>
            ))
          ) : (
            <p className="empty-mailbox">Your mailbox is empty.</p>
          )}
        </div>

        <div className="message-content">
          {selectedMessage ? (
            <>
              <h2>{selectedMessage.subject}</h2>
              <p className="message-sender">
                From: {selectedMessage.sender}
              </p>
              <p className="message-date">
                {selectedMessage.date}
              </p>
              <p className="message-text">
                {selectedMessage.text}
              </p>
            </>
          ) : (
            <p className="select-message">
              Select a message to read it.
            </p>
          )}
        </div>
      </section>
    </main>
  );
}

export default Mailbox;