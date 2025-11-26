import { useSelector, useDispatch } from 'react-redux';
import { setFilter } from '../store/todoSlice';
import Task from './Task';

export default function ListTask() {
  const tasks = useSelector((state) => state.todo.tasks);
  const filter = useSelector((state) => state.todo.filter);
  const dispatch = useDispatch();

  const filteredTasks = tasks.filter((task) => {
    if (filter === 'done') {
      return task.isDone;
    } else if (filter === 'notDone') {
      return !task.isDone;
    }
    return true; // 'all'
  });

  const handleFilterChange = (newFilter) => {
    dispatch(setFilter(newFilter));
  };

  return (
    <div className="list-task">
      <div className="filter-buttons">
        <button
          className={`filter-btn ${filter === 'all' ? 'active' : ''}`}
          onClick={() => handleFilterChange('all')}
        >
          All ({tasks.length})
        </button>
        <button
          className={`filter-btn ${filter === 'notDone' ? 'active' : ''}`}
          onClick={() => handleFilterChange('notDone')}
        >
          Not Done ({tasks.filter(t => !t.isDone).length})
        </button>
        <button
          className={`filter-btn ${filter === 'done' ? 'active' : ''}`}
          onClick={() => handleFilterChange('done')}
        >
          Done ({tasks.filter(t => t.isDone).length})
        </button>
      </div>

      <div className="tasks-container">
        {filteredTasks.length > 0 ? (
          filteredTasks.map((task) => (
            <Task key={task.id} task={task} />
          ))
        ) : (
          <p className="no-tasks">
            {filter === 'all' ? 'No tasks yet. Add one to get started!' :
             filter === 'done' ? 'No completed tasks yet.' :
             'No pending tasks. Great job!'}
          </p>
        )}
      </div>
    </div>
  );
}
