import { useRef, useEffect } from 'react';
import { ChatMessage } from './ChatMessage';
import './ChatMessages.css';

function ChatMessages({ chatMessages }) {
  const chatMessagesRef = useRef(null);

  useEffect(() => {
    const containerElem = chatMessagesRef.current;
    if (containerElem) {
      containerElem.scrollTop = containerElem.scrollHeight;
    }
  }, [chatMessages]);

  return (
    <div className="chat-messages-container" ref={chatMessagesRef}>
      {chatMessages.length === 0 ? (
        <div className="chat-background-text">
         What's on your mind today?
        </div>
      ) : (
        chatMessages.map((chatMessage) => (
          <ChatMessage
            key={chatMessage.id}
            {...chatMessage}
          />
        ))
      )}
    </div>
  );
}

export default ChatMessages;