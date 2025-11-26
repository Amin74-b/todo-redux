import { useState } from 'react';
import { useDispatch } from 'react-redux';
import { toggleTask, editTask, deleteTask } from '../store/todoSlice';

export default function Task({ task }) {
  const [isEditing, setIsEditing] = useState(false);
  const [editText, setEditText] = useState(task.description);
  const dispatch = useDispatch();

  const handleToggle = () => {
    dispatch(toggleTask(task.id));
  };

  const handleEdit = () => {
    if (editText.trim()) {
      dispatch(editTask({ id: task.id, description: editText }));
      setIsEditing(false);
    }
  };

  const handleDelete = () => {
    dispatch(deleteTask(task.id));
  };

  const handleKeyPress = (e) => {
    if (e.key === 'Enter') {
      handleEdit();
    } else if (e.key === 'Escape') {
      setIsEditing(false);
      setEditText(task.description);
    }
  };

  return (
    <div className={`task ${task.isDone ? 'done' : 'not-done'}`}>
      <input
        type="checkbox"
        checked={task.isDone}
        onChange={handleToggle}
        className="task-checkbox"
      />
      
      {isEditing ? (
        <input
          type="text"
          value={editText}
          onChange={(e) => setEditText(e.target.value)}
          onKeyPress={handleKeyPress}
          onBlur={handleEdit}
          autoFocus
          className="task-edit-input"
        />
      ) : (
        <span
          className={`task-description ${task.isDone ? 'completed' : ''}`}
          style={{ textDecoration: task.isDone ? 'line-through' : 'none' }}
        >
          {task.description}
        </span>
      )}

      <div className="task-actions">
        {!isEditing && (
          <button
            onClick={() => setIsEditing(true)}
            className="edit-btn"
          >
            Edit
          </button>
        )}
        <button
          onClick={handleDelete}
          className="delete-btn"
        >
          Delete
        </button>
      </div>
    </div>
  );
}
