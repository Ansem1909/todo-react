import { useContext, memo } from "react";
import Field from "@/shared/ui/Field";
import { SearchContext } from "@/entities/todo";

const SearchTaskForm = memo((props) => {
  SearchTaskForm.displayName = 'SearchTaskForm';

  const { styles } = props;

  const {
    searchQuery,
    setSearchQuery,
  } = useContext(SearchContext);

  return (
    <form
      className={styles.form}
      onSubmit={(event) => event.preventDefault()}
    >
      <Field
        className={styles.field}
        label="Search task"
        id="search-task"
        type="search"
        value={searchQuery}
        onInput={(event) => setSearchQuery(event.target.value)}
      />
    </form>
  )
})

export default SearchTaskForm;