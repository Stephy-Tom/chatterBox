import React, { useState, useEffect, useRef  } from "react";
import EmojiPicker from "emoji-picker-react";
import API from "../services/api";
import io from "socket.io-client";
import '../styles/chat.css'

const socket = io("http://localhost:5000");

function Chat({ user }) {
    console.log("Selected user:", user);
  const [message, setMessage] = useState("");
  const [messages, setMessages] = useState({});
  const [typing, setTyping] = useState("");
  const [showPicker, setShowPicker] = useState(false);
  const emojiRef = useRef();
  const currentUser = JSON.parse(localStorage.getItem("userInfo"));

 const sendMessage = async () => {
  if (!user) {
    alert("Select a user first");
    return;
  }
 
  if (message !== "") {
    const userInfo = JSON.parse(localStorage.getItem("userInfo"));

    const data = {
      text: message,
      receiver: user._id, // IMPORTANT
    };

    try {
      // ✅ 1. SAVE TO DATABASE
      const res = await API.post("/messages", data, {
        headers: {
          Authorization: `Bearer ${userInfo.token}`,
        },
      });
      console.log("Response:", res.data);
      const savedMessage = res.data;

      // ✅ 2. SEND REAL-TIME
      socket.emit("send_message", savedMessage);

      // ✅ 3. UPDATE UI
    setMessages((prev) => ({
  ...prev,
  [user.name]: [...(prev[user.name] || []), savedMessage],
}));

      setMessage("");

    } catch (err) {
      console.error(err);
    }
  }
};

useEffect(() => {
  socket.on("receive_message", (data) => {
    const fixedData = {
      ...data,
      createdAt: data.createdAt || new Date(),
    };

    if (!user) return;

    setMessages((prev) => ({
      ...prev,
      [user.name]: [...(prev[user.name] || []), fixedData],
    }));
  });

  return () => {
    socket.off("receive_message");
  };
}, [user]);// ✅ IMPORTANT

useEffect(() => {
  const handleOutsideClick = (event) => {
    if (
      emojiRef.current &&
      !emojiRef.current.contains(event.target)
    ) {
      setShowPicker(false);
    }
  };

  const handleEsc = (event) => {
    if (event.key === "Escape") {
      setShowPicker(false);
    }
  };

  document.addEventListener(
    "mousedown",
    handleOutsideClick
  );

  document.addEventListener(
    "keydown",
    handleEsc
  );

  return () => {
    document.removeEventListener(
      "mousedown",
      handleOutsideClick
    );

    document.removeEventListener(
      "keydown",
      handleEsc
    );
  };
}, []);

  const handleTyping = () => {
    if (user) {
      socket.emit("typing", "You");
    }
  };
 const handleEmojiClick = (emojiData) => {
  setMessage((prev) => prev + emojiData.emoji);
  //close picker
   setShowPicker(false);
  };
  return (
    <div className="chat">

      <div className="chat-header">
        {user ? `Chat with ${user.name}` : "Select a user"}
      </div>

      <div className="chat-body">

       {user && messages[user.name]?.map((m, i) => (
  <div
    key={i}
    className={`message ${
      String(m.sender) === String(currentUser._id) ? "own" : ""
    }`}
  >
    <b>
      {String(m.sender) === String(currentUser._id)
        ? "You"
        : user.name}
    </b>
    <p>{m.text}</p>
    <span>
      {m.createdAt
        ? new Date(m.createdAt).toLocaleTimeString()
        : ""}
    </span>
  </div>
))}

        <p className="typing">{typing}</p>

      </div>

      <div className="chat-footer">

  {/* Emoji Button */}
  <button
    onClick={(e) => {
      e.stopPropagation();
      setShowPicker(!showPicker);
    }}
  >
    😊
  </button>

  {/* Input */}
  <input
    value={message}
    onChange={(e) => setMessage(e.target.value)}
    onKeyPress={handleTyping}
    placeholder="Type message..."
  />

  {/* Send */}
  <button onClick={sendMessage}>
    Send
  </button>

  {/* Emoji Picker */}
  {showPicker && (
    <div
  className="emoji-picker"
  ref={emojiRef}
>
      <EmojiPicker onEmojiClick={handleEmojiClick} />
    </div>
  )}

</div>

      

    </div>
  );
}

export default Chat;