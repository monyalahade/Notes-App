import React, { useState } from "react";

const App = () => {
  const [title, setTitle] = useState("");
  const [details, setDetails] = useState("");
  const [task, setTask] = useState([]);

  function submitHandler(e) {
    e.preventDefault();
    const copyTask = [...task];
    copyTask.push({ title, details });
    setTask(copyTask);
    console.log(copyTask);
    setTitle("");
    setDetails("");
  }

  function deleteNote(idx) {
    const copyTask = [...task];
    copyTask.splice(idx, 1);
    setTask(copyTask);
  }

  return (
    <div className="h-screen lg:flex bg-black text-white ">
      <form
        onSubmit={(e) => {
          submitHandler(e);
        }}
        className="flex flex-col gap-4 p-10 lg:w-1/2 items-start "
      >
        <h1 className="text-3xl font-bold">Notes App</h1>
        <input
          value={title}
          onChange={(e) => {
            setTitle(e.target.value);
          }}
          className="px-5 py-2 w-full font-medium border-2 rounded outline-none"
          type="text"
          name="task"
          placeholder="Enter Your Task"
        />
        <textarea
          value={details}
          onChange={(e) => {
            setDetails(e.target.value);
          }}
          className="px-5 py-2 w-full h-30 flex flex-row items-start font-medium border-2 rounded outline-none"
          name="description"
          placeholder="Enter task Description..."
        ></textarea>
        <button className="px-5 py-2 w-full active:bg-gray-400 bg-white font-medium text-black text-2xl border-2 rounded">
          Add Note
        </button>
      </form>
      <div className="lg:w-1/2 lg:border-l-2 p-10">
        <h1 className="text-3xl font-bold">Recent Notes</h1>
        <div className="flex flex-wrap items-start justify-start gap-5 mt-5 h-[90%] overflow-auto">
          {task.map(function (elem, idx) {
            return (
              <div
                key={idx}
                className="h-50 w-45 p-5 flex flex-col justify-between rounded-2xl text-black bg-[url('https://www.nicepng.com/png/detail/67-679001_notes-document-notepad-office-reminder-sticky-note-paper.png')] bg-cover"
              >
                <div>
                  <h3 className="leading-tight text-l font-bold mt-6.5">
                    {elem.title}
                  </h3>
                  <p className=" leading-tight text-xs font-small text-gray-800">
                    {elem.details}
                  </p>
                </div>
                <button
                  onClick={() => {
                    deleteNote(idx);
                  }}
                  className="w-full bg-red-500 active:scale-95 rounded text-sm`"
                >
                  Delete
                </button>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
};

export default App;
