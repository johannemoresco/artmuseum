import React, { useState } from 'react';
const Chat = () => {
// input stores what the user is typing 
// setinput updates the input 
// messages is basically the chat history
// setmessages updates chathistory  
  const [input, setInput] = useState('');
  const [messages, setMessages] = useState([]);

  const handleSubmit = async (e) => {
    // the default form behavior is reloading the page when we submit, we want to stop this
    // bc we are creating this chatlog 
    e.preventDefault();
// this creates a new message object that we will be sending chatgpt 
// it tells it thwat the role is the user, and then the content is whats being inputted
    const newUserMessage = { role: 'user', content: input };
    // this line basically adds our new message to the chat history 
    // messages is our current list of all messages so far 
    // ...messages uses the spread operator to copy all existing messages
    // then we add the newUserMessage
    setMessages([...messages, newUserMessage]);
// we have this try/catch block 
// this just makes it so our app doesnt crash in case of anything not working 
// now we are sending a POST request to our flask route 
// it sends our message as a json 
// then we have the await which waits for a response 
    try {
      const res = await fetch("http://127.0.0.1:5000/chat", {
        method: "POST",
        headers: {
          "Content-Type": "application/json"
        },
        body: JSON.stringify({ message: input })
      });
    //   then this takes the response from Flask and converts it to a JS object
      const data = await res.json();
    //   we add artgpt's reply to the chat history 
      setMessages((prev) => [...prev, { role: 'assistant', content: data.reply }]);
    //   thtis clears the input field so that our user can type a new question
      setInput('');
    } catch (err) {
        // if anything goes wrong then it goes here
      console.error("Error chatting with ArtGPT:", err);
    }
  };

  return (
    <div>
      <h2>Talk to ArtGPT </h2>
      <div>
        {/* this goes thru all the messages in our message history and displays it */}
        {messages.map((msg, index) => (
          <div key={index}>
            {/* the strong tag prints either You if its the user or ArtGPT if its chatgpt */}
            <strong>{msg.role === 'user' ? 'You' : 'ArtGPT'}:</strong> 
            {/* this shows us the actual text of the message  */}
            {msg.content}
          </div>
        ))}
      </div>
      {/* when wthe user submits the form  then it runs our function */}
      <form onSubmit={handleSubmit}>
        {/* this is our input box  */}
        <input 
          type="text"
        //   whatever gets put here gets bind to our input variable 
          value={input}
        //   whenever the user types it updates our input every time 
          onChange={(e) => setInput(e.target.value)}
        //   this just is a placeholder
          placeholder="Ask something about art to ArtGPT! "
        />
        {/* submit button  */}
        <button type="submit">Send</button>
      </form>
    </div>
  );
};

export default Chat;
