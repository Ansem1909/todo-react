import {createContext, useMemo, memo } from 'react';
import useTasks from "./useTasks.js";
import useIncompleteTaskScroll from "./useIncompleteTaskScroll.js";

export const TasksStateContext = createContext({});
export const TasksActionsContext = createContext({});
export const SearchContext = createContext({});
export const TodoItemContext = createContext({});

const TasksStateProvider = memo(({ tasks, children }) => {
  const value = useMemo(() => ({ tasks }), [tasks]);

  return (
    <TasksStateContext.Provider value={value}>
      {children}
    </TasksStateContext.Provider>
  );
});

const TasksActionsProvider = memo(({ deleteTask, deleteAllTasks, toggleTaskComplete, addTask, newTaskInputRef, children }) => {
  const value = useMemo(() => ({
    deleteTask,
    deleteAllTasks,
    toggleTaskComplete,
    addTask,
    newTaskInputRef,
  }), [deleteTask, deleteAllTasks, toggleTaskComplete, addTask, newTaskInputRef]);

  return (
    <TasksActionsContext.Provider value={value}>
      {children}
    </TasksActionsContext.Provider>
  );
});

const SearchProvider = memo(({ searchQuery, setSearchQuery, filteredTasks, children }) => {
  const value = useMemo(() => ({
    searchQuery,
    setSearchQuery,
    filteredTasks,
  }), [searchQuery, setSearchQuery, filteredTasks]);

  return (
    <SearchContext.Provider value={value}>
      {children}
    </SearchContext.Provider>
  );
});

const TodoItemProvider = memo(({ disappearingTaskId, appearingTaskId, firstIncompleteTaskId, firstIncompleteTaskRef, children }) => {
  const value = useMemo(() => ({
    disappearingTaskId,
    appearingTaskId,
    firstIncompleteTaskId,
    firstIncompleteTaskRef,
  }), [disappearingTaskId, appearingTaskId, firstIncompleteTaskId, firstIncompleteTaskRef]);

  return (
    <TodoItemContext.Provider value={value}>
      {children}
    </TodoItemContext.Provider>
  );
});

export const TasksProvider = (props) => {
  const { children } = props;

  const {
    tasks,
    filteredTasks,
    deleteTask,
    deleteAllTasks,
    toggleTaskComplete,
    searchQuery,
    setSearchQuery,
    newTaskInputRef,
    addTask,
    disappearingTaskId,
    appearingTaskId,
  } = useTasks();

  const {
    firstIncompleteTaskId,
    firstIncompleteTaskRef,
  } = useIncompleteTaskScroll(tasks);

  const memoizedChildren = useMemo(() => children, [children]);

  return (
    <TasksActionsProvider
      deleteTask={deleteTask}
      deleteAllTasks={deleteAllTasks}
      toggleTaskComplete={toggleTaskComplete}
      addTask={addTask}
      newTaskInputRef={newTaskInputRef}
    >
      <TasksStateProvider tasks={tasks}>
        <SearchProvider
          searchQuery={searchQuery}
          setSearchQuery={setSearchQuery}
          filteredTasks={filteredTasks}
        >
          <TodoItemProvider
            disappearingTaskId={disappearingTaskId}
            appearingTaskId={appearingTaskId}
            firstIncompleteTaskId={firstIncompleteTaskId}
            firstIncompleteTaskRef={firstIncompleteTaskRef}
          >
            {memoizedChildren}
          </TodoItemProvider>
        </SearchProvider>
      </TasksStateProvider>
    </TasksActionsProvider>
  );
};