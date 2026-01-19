import axios from "axios";
import { useContext, useEffect, useState } from "react";

interface Task {
  id: string;
  taskName: string;
}
function Task({ token }: { token: string | null | undefined }) {
  const [tasks, setTasks] = useState<Task[]>();
  const [comment, setComment] = useState("");

  useEffect(() => {
    axios
      .get<Task[]>("http://localhost:3000/tasks")
      .then((response) => setTasks(response.data))
      .catch((err) => console.log(err));
  }, []);

  const handleComment = (e: React.ChangeEvent<HTMLInputElement>) => {
    setComment(e.target.value);
    console.log(comment);
  };
  const addComment = (id: string) => {
    const data = {
      text: comment,
      task_id: id,
    };


    console.log(token);
    axios
      .post("http://localhost:3000/comments", data, {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      })

      .then((response) => setComment(response.data))
      .catch((err) => console.log(err));
  };

  return (
    <>
      {tasks?.map((t) => (
        <div key={t.id}>
          <h1>{t.taskName}</h1>
          <input type="text" onChange={handleComment} name="comment" id="" />
          <button onClick={() => addComment(t.id)}>Комментировать</button>
        </div>
      ))}
    </>
  );
}

export default Task;
