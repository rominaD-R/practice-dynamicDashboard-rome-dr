import React from 'react';

const TaskItem = ({task}) => {
  return (
    <div className='taskItem'>
        {task.completed ? "✅" : "❌"} <span>{task.taskName}</span>
    </div>
  )
};

export default TaskItem;
