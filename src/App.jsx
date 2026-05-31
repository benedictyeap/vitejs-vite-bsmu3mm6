import { useState } from 'react'
import Lobby from './components/Lobby'

function App() {
  const [currentRoom, setCurrentRoom] = useState(null)
  const [userName, setUserName] = useState('')

  const handleCreateRoom = async (name) => {
    setUserName(name)
    const roomId = Math.random().toString(36).substring(2, 8).toUpperCase()
    setCurrentRoom({ id: roomId, name: `Room ${roomId}` })
  }

  if (currentRoom) {
    return (
      <div style={{ padding: '20px', fontFamily: 'system-ui, sans-serif' }}>
        <h1>Draft Room: {currentRoom.name}</h1>
        <p>Welcome, {userName}!</p>
        <p>Your room code: <strong>{currentRoom.id}</strong></p>
        <p style={{ color: '#666', marginTop: '20px' }}>Draft room functionality coming soon...</p>
      </div>
    )
  }

  return <Lobby onCreateRoom={handleCreateRoom} />
}

export default App
