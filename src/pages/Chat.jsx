import { useContext } from "react";
import { ChatList } from "../components";
import AuthContext from "../components/shared/AuthContext";

export function ChatPages() {
  const { user } = useContext(AuthContext)

  const otherUserId = user.id === '044d937a-e2e5-4df1-8ecf-6220266adb4a' ? '001f56d5-0068-4687-a15d-92f6d2d31198' : '044d937a-e2e5-4df1-8ecf-6220266adb4a'

  return (
    <div style={{ padding: '8rem 0 0 0'}}>
      <div>Hello, page chat is here</div>

      <ChatList currentUserId={user.id} otherUserId={otherUserId} />
    </div>
  )
}