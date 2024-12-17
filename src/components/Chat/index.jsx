import React, { useEffect, useRef, useState } from 'react';

import { initializeSocket, getSocket } from '../../config/socket';

import { FaPaperPlane } from "react-icons/fa6";
import { Link } from 'react-router-dom';
import { ImageComponent } from '../Image';

export const ChatList = ({ currentUserId, otherUserId, userDetail, messageList }) => {
  const inputRef = useRef(null);

  const { username, photo } = userDetail

  const [messages, setMessages] = useState([]);

  const [input, setInput] = useState('');
  const [heightInput, setHeightInput] = useState('31px')

  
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

  useEffect(() => {
    if (inputRef.current) {
      if (!input) {
        setHeightInput("31px");
      } else {
        setHeightInput("1px"); // Reset tinggi untuk menghitung ulang
        setHeightInput(`${inputRef.current.scrollHeight}px`); // Atur tinggi berdasarkan scrollHeight
      }
    }
  }, [input]);

  // useEffect(() => {
  //   const socket = initializeSocket(currentUserId);

  //   if (otherUserId) socket.emit('getMessages', { userId1: currentUserId, userId2: otherUserId });

  //   // Listen for incoming messages
  //   socket.on('messagesUpdated', (updatedMessages) => {
  //     setMessages(updatedMessages);
  //   });


  //   return () => {
  //     socket.off('messagesUpdated');
  //   }
  // }, [currentUserId, otherUserId]);

  return (
    <div className='chat-list--container'>
      <div className='user-receiver--container'>
        <div className='user-receiver--info'>
          <div className='img'>
            <ImageComponent src={photo} alt="user receiver photo" />
          </div>
          <div className='info'>
            <Link to={`/user-articles/${username}`}>
              <h4 className='user-name--info'>{username}</h4>
            </Link>
            <span className='user-last-seen--info d-none'>-</span>
          </div>
        </div>
      </div>

      <div className='chat-list--parent'>
          {messageList.length > 0 
            ? messageList.map((group) => (
                <div key={group.date} style={{ display: 'flex', flexDirection: 'column' }}>
                  <h3 className='date-group'>{group.date}</h3>
                  <div className='chat-list'>
                    {group.messages.map((msg, index) => (
                      <div key={index} className={`chat-bubble ${msg.senderId === currentUserId ? 'sent' : 'rcvd'}`}>
                        {msg.message}
                      </div>
                    ))}
                  </div>
                </div>
              )) 
            : <div style={{ textAlign: 'center' }}>No message available...</div>}

          {/* {messages.map((group) => (
            <div key={group.date} style={{ display: 'flex', flexDirection: 'column' }}>
              <h3 className='date-group'>{group.date}</h3>
              <div className='chat-list'>
                {group.messages.map((msg, index) => (
                  <div key={index} className={`chat-bubble ${msg.senderId === currentUserId ? 'sent' : 'rcvd'}`}>
                    {msg.message}
                  </div>
                ))}
              </div>
            </div>
          ))} */}

        {/* {messages.map((msg, index) => (
          <div key={index} className={`chat-bubble ${msg.senderId === currentUserId ? 'sent' : 'rcvd'}`}>
            {msg.message}
          </div>
        ))} */}
      </div>

      <div className='input-chat--container'>
        <textarea
          ref={inputRef}
          type="text"
          value={input}
          onChange={(e) => setInput(e.target.value)}
          placeholder="Type your message"
          style={{ height: heightInput }}
        ></textarea>
        <button onClick={sendMessage}>
          <FaPaperPlane width={25} height={25} color='black' />
        </button>
      </div>
    </div>
  );
};
