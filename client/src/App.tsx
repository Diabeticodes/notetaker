import { useState } from 'react';
import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import Toggle from './components/Toggle';

const API_URL = 'http://localhost:5001/api/notes';

interface Note {
  _id: string;
  title: string;
  content: string;
}

async function fetchNotes(): Promise<Note[]> {
  const res = await fetch(API_URL);
  return res.json();
}

async function addNote(note: {
  title: string;
  content: string;
}): Promise<Note> {
  const res = await fetch(API_URL, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
    },
    body: JSON.stringify(note),
  });
  return res.json();
}

function App() {
  const queryClient = useQueryClient();
  const [title, setTitle] = useState('');
  const [content, setContent] = useState('');
  const [darkMode, setDarkMode] = useState(false);

  const { data: notes = [], isLoading } = useQuery<Note[]>({
    queryKey: ['notes'],
    queryFn: fetchNotes,
  });

  const addNoteMutation = useMutation({
    mutationFn: (note: { title: string; content: string }) => addNote(note),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['notes'] });
    },
  });

  const deleteNoteMutation = useMutation({
    mutationFn: deleteNote,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['notes'] });
    },
    onError: (error) => {
      console.error(error);
      alert('Failed to delete note');
    },
  });

  async function deleteNote(id: string): Promise<void> {
    const res = await fetch(`${API_URL}/${id}`, { method: 'DELETE' });
    if (!res.ok) {
      const errorText = await res.text();
      throw new Error(`Failed to delete note: ${errorText}`);
    }
  }

  if (isLoading) {
    return <div className='text-center mt-10 text-xl'>Loading...</div>;
  }

  return (
    <div className={darkMode ? 'dark' : ''}>
      <div className='min-h-screen bg-white dark:bg-gray-900 text-gray-900 dark:text-gray-100 p-6'>
        <div className='max-w-2xl mx-auto'>
          <header className='flex justify-between items-center mb-6'>
            <h1 className='text-4xl font-bold'>📝 Note Taker</h1>
            <Toggle darkMode={darkMode} setDarkMode={setDarkMode} />
          </header>

          {/* Add notes form */}
          <div className='bg-gray-100 dark:bg-gray-800 p-4 rounded shadow mb-6'>
            <input
              className='border rounded p-2 w-full mb-2 dark:bg-gray-700 dark:border-gray-600 dark:text-gray-100 bg-white'
              onChange={(e) => setTitle(e.target.value)}
              placeholder='Title'
              value={title}
            />
            <textarea
              className='border rounded p-2 w-full mb-2 dark:bg-gray-700 dark:border-gray-600 dark:text-gray-100 bg-white'
              onChange={(e) => setContent(e.target.value)}
              placeholder='Content'
              value={content}
            />
            <button
              className='bg-blue-500 text-white px-4 py-2 rounded hover:bg-blue-600 w-full cursor-pointer'
              onClick={() => {
                if (title && content) {
                  addNoteMutation.mutate({ title, content });
                  setTitle('');
                  setContent('');
                }
              }}
            >
              Add Note
            </button>
          </div>

          {/* Notes list */}
          <ul className='space-y-4'>
            {notes.map((note: Note) => (
              <li
                key={note._id}
                className='bg-white dark:bg-gray-700 p-4 rounded shadow flex justify-between items-start'
              >
                <div>
                  <h2 className='text-xl font-semibold mb-2'>{note.title}</h2>
                  <p>{note.content}</p>
                </div>
                <button
                  className='bg-red-500 text-white px-3 py-1 rounded hover:bg-red-600 cursor-pointer'
                  onClick={() => deleteNoteMutation.mutate(note._id)}
                >
                  Delete
                </button>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </div>
  );
}

export default App;
