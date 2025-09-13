import { useContext, useEffect, useState } from "react";

import styled from "styled-components";

import AuthContext from "../components/shared/AuthContext";
import { Metadata, ChatList, LoadingScreen, UserChat } from "../components";

import { GetChatList } from "../data/chat";

import { getSocket, initializeSocket } from "../config/socket";
import { useLocation, useNavigate } from "react-router-dom";

const Container = styled.div`
  display: flex;
  flex-direction: row;
  background: white;
  margin-top: 2rem;
  
  @media only screen and (min-width: 992px) {

    box-shadow: 0 10px 15px -3px rgb(0 0 0 / 0.1), 0 4px 6px -4px rgb(0 0 0 / 0.1);
    height: 500px;
    max-height: 650px;
    overflow: hidden;

    margin: 5.5rem 4rem 0;

    border-radius: 12px;
  }
`;

const UserListContainer = styled.div`
  display: ${props => props.isVisible ? 'flex' : 'none'};
  flex-direction: column;

  padding-bottom: 1rem;
  overflow-y: auto;
  position: relative;

  width: 100%;
  
  @media only screen and (min-width: 992px) {
    display: flex;
    width: 23%;
    max-width: 25%;
  }
`;

const ChatListContainer = styled.div`
  display: ${props => props.isVisible ? 'flex' : 'none'};
  flex: 1;

  @media only screen and (min-width: 992px) {
    display: flex;
    width: 77%;
  }
`;

const SearchInput = styled.div`
  position: sticky;
  top: 0;

  margin-top: 0.5rem;
  padding: 0.5rem 1rem;
  // background: #E5E5E5;
  // background: peru;

  ._ {}

  input {
    width: 100%;
    outline: none;
    border: none;
    padding: 0.5rem 1rem;
    border-radius: 12px;

    font-size: 1em;
  }  
`;

export function ChatPages() {
  const { user } = useContext(AuthContext)
  const { search } = useLocation()
  const navigate = useNavigate()

  const [userList, setUserList] = useState([])
  const [searchQuery, setSearchQuery] = useState("");
  const [filteredUsers, setFilteredUsers] = useState([]);
  const [fetchingUser, setFetchingUser] = useState(false);

  const [chatActive, setChatActive] = useState(null)
  const [userActiveDetail, setUserActiveDetail] = useState(null)

  const [messageList, setMessageList] = useState([])
  const [isLoading, setLoading] = useState(true)

  const handleClick = (userId) => {
    if (!userId) return

    assignActiveUser(userId)
  }

  const assignActiveUser = (userId) => {
    if (!userId) return
    
    const params = new URLSearchParams(search);
    params.set('user', userId);
    navigate(`/chat-list?${params.toString()}`, { replace: true });

    setChatActive(userId)

    const _userActiveDetail = userList.find(item => item.userId === userId)
    if (_userActiveDetail) setUserActiveDetail(_userActiveDetail)

    if (isLoading) setLoading(false)
  }

  const unassignActiveUser = () => {
    const params = new URLSearchParams(search);
    const targetUserId = params.get('user')

    setChatActive(null);
    setUserActiveDetail(null);

    if (targetUserId) navigate('/chat-list', { replace: true });
  }

  const handleBackAction = () => unassignActiveUser()

  const handleReportMsg = (message) => {
    if (user.id === message.senderId) return

    const socket = getSocket();

    socket.emit("updateMessage", {
      messageId: message.id, 
      userId: user.id, 
      action: "HIDE",
    });
  }

  useEffect(() => {
    const fetchUserList = async() => {
      setFetchingUser(true)
      try {
        const result = await GetChatList()
  
        if (result.code !== 200) return alert('something went wrong')
  
        const data = result.data
  
        setUserList(data)
        if (isLoading) setLoading(false)
      } catch (error) {
        console.error(error);
      } finally {
        setFetchingUser(false)
      }
    }

    if (user) fetchUserList()

  }, [user])

  useEffect(() => {
    const handleKeyDown = (event) => event.key === "Escape" && handleBackAction()
    const handleUserChatListUpdated = (data) => setUserList(data.res.data);
    const handleMessagesUpdated = (updatedMessages) => setMessageList(updatedMessages);

    const socket = initializeSocket(user.id);

    if (chatActive) {
      socket.emit('getMessages', { userId1: user.id, userId2: chatActive });
      window.addEventListener("keydown", handleKeyDown);
    }
    
    socket.on('userChatListUpdated', handleUserChatListUpdated);
    socket.on('messagesUpdated', handleMessagesUpdated);

    return () => {
      socket.off('userChatListUpdated', handleUserChatListUpdated);
      socket.off('messagesUpdated', handleMessagesUpdated);

      window.removeEventListener("keydown", handleKeyDown);
    }
  }, [user.id, chatActive]);

  useEffect(() => {
    const params = new URLSearchParams(search);
    const targetUserId = params.get('user')

    if (userList.length > 0 && targetUserId) assignActiveUser(targetUserId)
    
  }, [userList, search])

  useEffect(() => {
    if (!searchQuery) {
      setFilteredUsers(userList);
    } else {
      const filtered = userList.filter((u) =>
        u.username.toLowerCase().includes(searchQuery.toLowerCase())
      );
      setFilteredUsers(filtered);
    }
  }, [searchQuery, userList]);

  if (isLoading) return <div style={{ padding: '15rem 0 10rem', display: 'flex', justifyContent: 'center' }}><LoadingScreen /></div>

  return (
    <div>
      <Metadata page={window.location.href} titlePage={`Chat • Bipi World`} />
      <Container>
        <UserListContainer isVisible={!chatActive}>
          <SearchInput>
            <input
              type="search"
              placeholder="Search a chat"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)} />
          </SearchInput>

          {!fetchingUser
            ? filteredUsers.length > 0 
              ? filteredUsers.map((user, index) => (
                  <UserChat key={index} user={user} chatActive={chatActive} onClick={() => handleClick(user.userId)} />
                ))
                : <div style={{ textAlign: 'center', marginTop: '1rem' }}>No user found</div>
            : <span style={{ textAlign: 'center', marginTop: '1rem' }}><LoadingScreen /></span>
          }
          {filteredUsers.length > 9 && <span style={{ textAlign: 'center', fontSize: '0.8em' }}>End of list</span>}
        </UserListContainer>

        <ChatListContainer isVisible={chatActive}>
          {chatActive
            ? <ChatList
                currentUserId={user.id}
                otherUserId={chatActive}
                userDetail={userActiveDetail}
                messageList={messageList}
                backAction={handleBackAction}
                handleReportMsg={handleReportMsg}
              /> 
            : <div className="d-flex justify-content-center w-100 mt-5">
                <h1>Bipi Chat Connect with others</h1>
              </div>
          }
        </ChatListContainer>
      </Container>
    </div>
  )
}