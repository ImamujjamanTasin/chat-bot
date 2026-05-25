# React Chat Application 🤖

A modern, interactive chat application built with React that features a customizable chatbot with persistent message storage and a clean, user-friendly interface.

## ✨ Features

- **Real-time Chat Interface**: Seamless conversation flow between users and chatbot
- **Persistent Storage**: Messages are automatically saved to localStorage, preserving conversation history across browser sessions
- **Customizable Chatbot Responses**: Pre-defined and dynamic responses including:
  - Standard greeting messages
  - Farewell messages  
  - Dynamic unique ID generation
- **Auto-scrolling**: Chat automatically scrolls to display the latest messages
- **Message Management**:
  - Send messages via button click or Enter key
  - Clear entire conversation history
  - Timestamps for each message
- **Responsive Design**: Clean, modern UI that works across different screen sizes

## 🛠️ Technologies Used

- **React 18+** - Frontend framework
- **dayjs** - For timestamp formatting and management
- **supersimpledev/chatbot** - Chatbot response handling library
- **localStorage API** - Persistent data storage
- **Web Crypto API** - For generating unique IDs

## 📋 Prerequisites

Before you begin, ensure you have the following installed:
- Node.js (v14 or higher)
- npm or yarn package manager

## 🚀 Installation

1. **Clone the repository**
```bash
git clone <your-repository-url>
cd <project-folder>