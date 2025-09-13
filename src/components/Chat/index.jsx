import { useEffect, useRef, useState } from 'react';
import { useFloating, autoUpdate } from '@floating-ui/react-dom';

import { getSocket } from '../../config/socket';

import { FaPaperPlane } from "react-icons/fa6";
import { HiArrowLeft, HiChevronDown } from "react-icons/hi";

import { Link } from 'react-router-dom';
import { ImageComponent } from '../Image';
import { formatDate } from '../../utils/formatDate';

export const ChatList = ({ currentUserId, otherUserId, userDetail, messageList, backAction, handleReportMsg }) => {
  const inputRef = useRef(null);
  const chatContainer = useRef(null)

  const { username, photo } = userDetail;

  const [input, setInput] = useState('');
  const [heightInput, setHeightInput] = useState('31px')
  const [activeBubble, setActiveBubble] = useState(null)
  const { refs } = useFloating({
    placement: 'top',
  });
  
  const sendMessage = () => {
    const value = input.trim()

    if (!value) {
      setHeightInput('31px')
      setInput('')
      console.log('no input...', value)
      return;
    } 

    const socket = getSocket();

    const message = {
      senderId: currentUserId,
      receiverId: otherUserId,
      message: value,
    };

    socket.emit('sendMessage', message);
    setInput('');
  };

  const onKeyUp = (event) => {
    const key = event.key

    if (key === 'Enter') sendMessage()
  }

  const _handleReportMsg = (msg) => {
    handleReportMsg(msg)
    setActiveBubble(null)
  }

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

  useEffect(() => {
    if (otherUserId && messageList.length > 1) {
      if (chatContainer.current) {
        chatContainer.current.scrollTop = chatContainer.current.scrollHeight;
      }
    }
  }, [otherUserId, messageList])

  useEffect(() => {
    const handleClickOutside = (event) => !event.target.closest(".chat-bubble") && setActiveBubble(null);

    if (activeBubble) document.addEventListener("mousedown", handleClickOutside);

    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, [activeBubble]);

  return (
    <div className='chat-list--container'>
      <div className='user-receiver--container'>
        <div className='user-receiver--info'>
          <HiArrowLeft size={20} onClick={backAction} style={{ cursor: 'pointer' }} />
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

      <div className='chat-list--parent' ref={chatContainer}>
          {messageList.length > 0
            ? messageList.map((group, index) => {
              if (group.messages.length === 1 && !group.messages[0].message) return <div key={index} style={{ textAlign: 'center' }}>Send you first message...</div>
              return (
                <div key={index} style={{ display: 'flex', flexDirection: 'column' }}>
                  {group.messages.some((msg) => msg.message) ? <span className='date-group'>{formatDate(group.date, 'dd-MM-yyyy' , true)}</span> : null}
                  <div className='chat-list'>
                    {group.messages.map((msg, index) => (
                        msg.message 
                        ?
                         <div key={index} className={`chat-bubble ${msg.senderId === currentUserId ? 'sent' : 'rcvd'}`}>
                            {msg.isHidden ? <span className='hidden-message'>[reported message]</span> : msg.message}

                            <span className='chat-time'>{formatDate(msg.createdAt, 'HH:mm')}</span>
                            {msg.senderId !== currentUserId && (!msg.isHidden && !msg.isDeleted) ?
                              <HiChevronDown
                                ref={refs.setReference}
                                size={20}
                                className='chat-actions'
                                onClick={() => setActiveBubble(activeBubble === msg.id ? null : msg.id)}/>
                              : null
                            }

                            {activeBubble === msg.id && (
                              <div ref={refs.setFloating} className='more-actions'>
                                <span onClick={() => _handleReportMsg(msg)}>Report</span>
                              </div>
                            )}
                          </div>
                        : null
                    ))}
                  </div>
                </div>
              )
            }) 
            : <div style={{ textAlign: 'center' }}>No message available...</div>}
      </div>

      <div className='input-chat--container'>
        <textarea
          ref={inputRef}
          type="text"
          value={input}
          onChange={(e) => setInput(e.target.value)}
          placeholder="Type your message"
          style={{ height: heightInput }}
          onKeyUp={onKeyUp}
        ></textarea>
        <button onClick={sendMessage}>
          <FaPaperPlane width={25} height={25} color='black' />
        </button>
      </div>
    </div>
  );
};
