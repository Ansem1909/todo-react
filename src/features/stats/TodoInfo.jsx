import { memo, useContext, useMemo } from 'react';
import { TasksStateContext, TasksActionsContext } from "@/entities/todo";

const TodoInfo = memo((props) => {
  TodoInfo.displayName = 'TodoInfo';

  const { styles } = props;

  const {
    tasks,
  } = useContext(TasksStateContext);

  const {
    deleteAllTasks,
  } = useContext(TasksActionsContext);

  const total = tasks.length;
  const hasTasks = total > 0;

  const done = useMemo(() => {
    return tasks.filter(({ isDone }) => isDone).length
  }, [tasks])

  return (
    <div className={styles.info}>
      <div className={styles.totalTasks}>Done {done} from {total}</div>
      {hasTasks && (
        <button
          className={styles.deleteAllButton}
          type="button"
          onClick={deleteAllTasks}
        >
          Delete all
        </button>
      )}
    </div>
  )
})

export default memo(TodoInfo);