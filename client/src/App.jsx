import { useState } from "react";
import Chat from "./Chat";

export default function App() {
  const [joined, setJoined] = useState(false);
  const [username, setUsername] = useState("");
  const [room, setRoom] = useState("");

  if (!joined) {
    return (
      <div style={{ padding: 20 }}>
        <h2>Join Chat</h2>
        <input placeholder="Username" onChange={e => setUsername(e.target.value)} />
        <input placeholder="Room" onChange={e => setRoom(e.target.value)} />
        <button onClick={() => setJoined(true)}>Join</button>
      </div>
    );
  }

  return <Chat username={username} room={room} />;
}
