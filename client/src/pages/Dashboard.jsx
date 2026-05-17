import { useEffect, useState } from "react";

import { useNavigate } from "react-router-dom";

import api from "../services/api";

function Dashboard() {

  const navigate = useNavigate();

  const [notes, setNotes] = useState([]);

  const [title, setTitle] = useState("");

  const [content, setContent] = useState("");

  const [editingId, setEditingId] = useState(null);

  const [summaries, setSummaries] = useState({});

  const token = localStorage.getItem("token");

  const fetchNotes = async () => {

    try {

      const response = await api.get(
        "/notes",
        {
          headers: {
            authorization: token,
          },
        }
      );

      setNotes(response.data);

    } catch (error) {

      console.log(error);

    }

  };

  useEffect(() => {

    fetchNotes();

  }, []);

  const createOrUpdateNote = async () => {

    try {

      if (editingId) {

        await api.put(
          `/notes/${editingId}`,
          {
            title,
            content,
          },
          {
            headers: {
              authorization: token,
            },
          }
        );

        setEditingId(null);

      } else {

        await api.post(
          "/notes",
          {
            title,
            content,
          },
          {
            headers: {
              authorization: token,
            },
          }
        );

      }

      setTitle("");

      setContent("");

      fetchNotes();

    } catch (error) {

      console.log(error);

    }

  };

  const deleteNote = async (id) => {

    try {

      await api.delete(
        `/notes/${id}`,
        {
          headers: {
            authorization: token,
          },
        }
      );

      fetchNotes();

    } catch (error) {

      console.log(error);

    }

  };

  const editNote = (note) => {

    setTitle(note.title);

    setContent(note.content);

    setEditingId(note._id);

  };

  const summarizeNote = async (content, id) => {

    try {

      const response = await api.post(
        "/ai/summarize",
        {
          content,
        },
        {
          headers: {
            authorization: token,
          },
        }
      );

      setSummaries((prev) => ({
        ...prev,
        [id]: response.data.summary,
      }));

    } catch (error) {

      console.log(error);

    }

  };

  const logout = () => {

    localStorage.removeItem("token");

    navigate("/");

  };

  return (

    <div className="min-h-screen bg-gray-100 p-6">

      <div className="flex justify-between items-center mb-6">

        <h1 className="text-3xl font-bold">
          Dashboard
        </h1>

        <button
          onClick={logout}
          className="bg-red-500 text-white px-4 py-2 rounded"
        >
          Logout
        </button>

      </div>

      <div className="bg-white p-6 rounded shadow mb-6">

        <input
          type="text"
          placeholder="Title"
          value={title}
          onChange={(e) =>
            setTitle(e.target.value)
          }
          className="w-full p-3 border rounded mb-4"
        />

        <textarea
          placeholder="Content"
          value={content}
          onChange={(e) =>
            setContent(e.target.value)
          }
          className="w-full p-3 border rounded mb-4"
        />

        <button
          onClick={createOrUpdateNote}
          className="bg-black text-white px-5 py-3 rounded"
        >
          {
            editingId
              ? "Update Note"
              : "Create Note"
          }
        </button>

      </div>

      <div className="grid md:grid-cols-3 gap-4">

        {
          notes.map((note) => (

            <div
              key={note._id}
              className="bg-white p-4 rounded shadow"
            >

              <h2 className="text-xl font-bold">
                {note.title}
              </h2>

              <p className="mt-2">
                {note.content}
              </p>

              <div className="flex gap-2 mt-4">

                <button
                  onClick={() => editNote(note)}
                  className="bg-blue-500 text-white px-4 py-2 rounded"
                >
                  Edit
                </button>

                <button
                  onClick={() =>
                    summarizeNote(
                      note.content,
                      note._id
                    )
                  }
                  className="bg-green-500 text-white px-4 py-2 rounded"
                >
                  Summarize
                </button>

                <button
                  onClick={() =>
                    deleteNote(note._id)
                  }
                  className="bg-red-500 text-white px-4 py-2 rounded"
                >
                  Delete
                </button>

              </div>

              {
                summaries[note._id] && (

                  <div className="mt-4 bg-gray-100 p-3 rounded">

                    <h3 className="font-bold mb-2">
                      AI Summary
                    </h3>

                    <p>
                      {summaries[note._id]}
                    </p>

                  </div>

                )
              }

            </div>

          ))
        }

      </div>

    </div>

  );

}

export default Dashboard;