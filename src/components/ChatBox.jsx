// import { useState } from "react";
// import { FiSend } from "react-icons/fi";
// import { BsEmojiSmile } from "react-icons/bs";
// import EmojiPicker from 'emoji-picker-react'; // Import thư viện
// import "./ChatBox.css";

// function ChatBox() {
//   const [messages, setMessages] = useState([
//     { id: 1, text: "Hello 👋", sender: "other" },
//     { id: 2, text: "Hi, how are you?", sender: "me" },
//     { id: 3, text: "I’m good, thanks!", sender: "other" },
//   ]);
//   const [newMessage, setNewMessage] = useState("");
//   const [showPicker, setShowPicker] = useState(false);

//   const handleSend = () => {
//     if (newMessage.trim() === "") return;
//     setMessages([
//       ...messages,
//       { id: Date.now(), text: newMessage, sender: "me" },
//     ]);
//     setNewMessage("");
//     setShowPicker(false);
//   };

//   const onEmojiClick = (emojiObject) => {
//     setNewMessage(prevMsg => prevMsg + emojiObject.emoji);
//     setShowPicker(false);
//   };

//   return (
//     <div className="app">
//       {/* Sidebar */}
//       <div className="sidebar">
//         <h2>Đoạn chat</h2>
//         <div className="chat-list">
//           <div className="chat-item active">Giang giú</div>
//           <div className="chat-item">Khôi khú</div>
//           <div className="chat-item">Minh Lê</div>
//         </div>
//       </div>

//       {/* Chat area */}
//       <div className="chat-area">
//         <div className="chat-header">
//           Giang giú
//         </div>

//         <div className="chat-box">
//           {messages.map((msg) => (
//             <div
//               key={msg.id}
//               className={`message ${msg.sender === "me" ? "me" : "other"}`}
//             >
//               {msg.text}
//             </div>
//           ))}
//         </div>

//         <div className="chat-input">
//           {showPicker && <EmojiPicker onEmojiClick={onEmojiClick} />}
//           <input
//             type="text"
//             value={newMessage}
//             onChange={(e) => setNewMessage(e.target.value)}
//             placeholder="Aa"
//             onKeyDown={(e) => e.key === "Enter" && handleSend()}
//           />
//           <button className="emoji-btn" onClick={() => setShowPicker(!showPicker)}>
//               <BsEmojiSmile size={20} className="emoji-icon" />
//             </button>
            
//           <button onClick={handleSend} className="send-btn">
//             <FiSend size={20} />          
//           </button>
//            <button className="send-btn"><BsEmojiSmile size={20} className="emoji-icon" /></button>
//         </div>
//       </div>
//     </div>
//   );
// }

// export default ChatBox;