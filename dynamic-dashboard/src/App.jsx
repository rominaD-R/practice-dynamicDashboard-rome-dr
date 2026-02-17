// import { useState } from 'react'
import MemberGreeting from './components/MemberGreeting';
import RegularGreeting from './components/RegularGreet';
import TaskItem from './components/TaskItem';
import './App.css'

function App() {
  const dateString = new Date().toLocaleDateString();
  const username = 'Steve';
  const isMember = true;
  const tasks = [
    {
      taskName: "Clean my room",
      completed: false
    },
    {
      taskName: "Make lasagna for neighbor",
      completed: true
    }
  ]

  return (
    <div>
      <h1>Hello {username}!</h1>
      <b>{dateString}</b>
      {isMember ? <MemberGreeting /> : <RegularGreeting />}
      <div>
        <h3>Here are your tasks: </h3>
        {tasks.map((task) => <TaskItem key={task.taskName} task={task} />)}
      </div>
    </div>
  )
}

export default App
