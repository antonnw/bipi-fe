import React, { useEffect, useState } from 'react';

import { initializeSocket, getSocket } from '../../config/socket';

export const ChatList = ({ currentUserId, otherUserId }) => {
  const [messages, setMessages] = useState([]);

  const [input, setInput] = useState('');

  useEffect(() => {
    const socket = initializeSocket(currentUserId);

    socket.emit('getMessages', { userId1: currentUserId, userId2: otherUserId });

    // Listen for incoming messages
    socket.on('messagesUpdated', (updatedMessages) => {
      setMessages(updatedMessages);
    });


    return () => {
      socket.off('messagesUpdated');
    };
  }, [currentUserId, otherUserId]);

  const sendMessage = () => {
    const socket = getSocket();

    const message = {
      senderId: currentUserId, // Replace with dynamic user ID
      receiverId: otherUserId, // Replace with dynamic receiver ID
      message: input,
    };

    socket.emit('sendMessage', message);
    setInput('');
  };

  return (
    <div>
      <div>
        {messages.map((msg, index) => (
          <div key={index} className={msg.senderId === currentUserId ? 'sent' : 'received'}>
            <strong>{msg.senderId}</strong>: {msg.message}
          </div>
        ))}
      </div>
      <input
        type="text"
        value={input}
        onChange={(e) => setInput(e.target.value)}
        placeholder="Type your message"
      />
      <button onClick={sendMessage}>Send</button>
    </div>
  );
};
