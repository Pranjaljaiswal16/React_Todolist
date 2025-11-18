import { useState } from "react";
import "./App.css";

function App() {
  const [title, settitle] = useState("");
  const [desc, setdesc] = useState("");
  const [mainTask, setmainTask] = useState([]);

  const submitHandler = (e) => {
    e.preventDefault();
    setmainTask([...mainTask, { title, desc }]);

    settitle("");
    setdesc("");
  };

  const deleteHandler = (i) => {
    let copytask = [...mainTask];
    copytask.splice(i, 1);
    setmainTask(copytask);
  };

  let renderTask = <h2>No Task Available</h2>;

  if (mainTask.length > 0) {
    renderTask = mainTask.map((t, i) => {
      return (
        <li key={i} className="flex items-center justify-between mb-8">
          <div className="flex  items-center justify-between mb-5 w-2/3">
            <h5 className="text-2xl font-semibold">{t.title}</h5>
            <h6 className="text-lg font-medium">{t.desc}</h6>
          </div>

          <button
            onClick={() => {
              deleteHandler(i);
            }}
            className="bg-red-400 text-white py-2 px-4 rounded font-bold"
          >
            Delete
          </button>
        </li>
      );
    });
  }

  return (
    <>
      <h1
        className="bg-black text-white p-5 text-2xl text-center font-bold
      font-serif"
      >
        Todo List
      </h1>

      <form onSubmit={submitHandler}>
        <input
          type="text"
          className="border-zinc-800 border-2 m-8 p-2"
          placeholder="Enter Title Here"
          value={title}
          onChange={(e) => {
            settitle(e.target.value);
          }}
        />

        <input
          type="text"
          className="border-zinc-800 border-2 m-8 p-2"
          placeholder="Enter Description Here"
          onChange={(e) => {
            setdesc(e.target.value);
          }}
        />

        <button className="border-2 border-black p-1 text-2xl bg-black text-white rounded m-5">
          Add Task
        </button>
      </form>
      <hr />

      <div className="p-8 bg-slate-200">
        <ul>{renderTask}</ul>
      </div>
    </>
  );
}

export default App;
