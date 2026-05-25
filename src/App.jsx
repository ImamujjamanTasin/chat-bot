import { useState, useEffect } from 'react';
import { Chatbot } from 'supersimpledev';
import {ChatInput} from './components/ChatInput'
import  ChatMessages  from './components/ChatMessages';

import './App.css'

 function App() {
        const [chatMessages, setChatMessages] = useState(JSON.parse(localStorage.getItem('messages'))|| []);
        // const [chatMessages, setChatMessages] = array;
        // const chatMessages = array[0];
        // const setChatMessages = array[1];

        useEffect(()=>{
              Chatbot.addResponses({
                'goodbye': 'Goodbye. Have a great Day!',
                'give me a unique id': function(){
                  return `Sure! Here's a unique ID:${crypto.randomUUID()}`;
                },
                'hi' : 'Hello! How can I help you today ?'
              });
        }, []);

        useEffect(()=>{
          localStorage.setItem('messages', JSON.stringify(chatMessages));
        }, [chatMessages]);

        return (
          <div className="app-container">
            <ChatMessages
              chatMessages={chatMessages}
            />
            <ChatInput
              chatMessages={chatMessages}
              setChatMessages={setChatMessages}
            />
          </div>
        );
      }

export default App
