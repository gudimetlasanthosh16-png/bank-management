import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Plus, Trash2, CheckCircle, Circle, ListTodo, Loader2 } from 'lucide-react';

const API_URL = 'http://localhost:5000/api/todos';

export default function TodoApp() {
    const [todos, setTodos] = useState([]);
    const [input, setInput] = useState('');
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        fetchTodos();
    }, []);

    const fetchTodos = async () => {
        try {
            const res = await fetch(API_URL);
            const data = await res.json();
            setTodos(data);
        } catch (err) {
            console.error('Failed to fetch:', err);
        } finally {
            setLoading(false);
        }
    };

    const addTodo = async (e) => {
        e.preventDefault();
        if (!input.trim()) return;

        try {
            const res = await fetch(API_URL, {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ text: input }),
            });
            const newTodo = await res.json();
            setTodos([newTodo, ...todos]);
            setInput('');
        } catch (err) {
            console.error('Failed to add:', err);
        }
    };

    const toggleTodo = async (id, completed) => {
        try {
            await fetch(`${API_URL}/${id}`, {
                method: 'PATCH',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ completed: !completed }),
            });
            setTodos(todos.map(t => t.id === id ? { ...t, completed: !completed } : t));
        } catch (err) {
            console.error('Failed to toggle:', err);
        }
    };

    const deleteTodo = async (id) => {
        try {
            await fetch(`${API_URL}/${id}`, { method: 'DELETE' });
            setTodos(todos.filter(t => t.id !== id));
        } catch (err) {
            console.error('Failed to delete:', err);
        }
    };

    return (
        <div className="max-w-xl mx-auto pt-12">
            <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                className="glass p-8"
            >
                <div className="flex items-center gap-3 mb-8">
                    <div className="w-10 h-10 rounded-lg bg-indigo-500/20 flex items-center justify-center text-indigo-400">
                        <ListTodo size={24} />
                    </div>
                    <h2 className="text-2xl font-bold">Today's Tasks</h2>
                </div>

                <form onSubmit={addTodo} className="flex gap-2 mb-8">
                    <input
                        type="text"
                        value={input}
                        onChange={(e) => setInput(e.target.value)}
                        placeholder="What needs to be done?"
                        className="flex-1 bg-white/5 border border-white/10 rounded-xl px-4 py-3 outline-none focus:border-indigo-500/50 transition-colors"
                    />
                    <button
                        type="submit"
                        className="btn-primary p-3 flex items-center justify-center"
                    >
                        <Plus size={24} />
                    </button>
                </form>

                {loading ? (
                    <div className="flex justify-center py-12">
                        <Loader2 className="animate-spin text-indigo-500" size={32} />
                    </div>
                ) : (
                    <div className="space-y-3">
                        <AnimatePresence>
                            {todos.map((todo) => (
                                <motion.div
                                    key={todo.id}
                                    initial={{ opacity: 0, x: -20 }}
                                    animate={{ opacity: 1, x: 0 }}
                                    exit={{ opacity: 0, x: 20 }}
                                    className="flex items-center justify-between p-4 rounded-xl bg-white/5 border border-white/5 hover:border-white/10 transition-colors group"
                                >
                                    <div className="flex items-center gap-3">
                                        <button
                                            onClick={() => toggleTodo(todo.id, todo.completed)}
                                            className={`transition-colors ${todo.completed ? 'text-green-500' : 'text-gray-500 hover:text-indigo-400'}`}
                                        >
                                            {todo.completed ? <CheckCircle size={22} /> : <Circle size={22} />}
                                        </button>
                                        <span className={`text-lg transition-all ${todo.completed ? 'line-through text-gray-500' : 'text-gray-200'}`}>
                                            {todo.text}
                                        </span>
                                    </div>
                                    <button
                                        onClick={() => deleteTodo(todo.id)}
                                        className="opacity-0 group-hover:opacity-100 p-2 text-gray-500 hover:text-red-500 transition-all"
                                    >
                                        <Trash2 size={18} />
                                    </button>
                                </motion.div>
                            ))}
                        </AnimatePresence>
                        {todos.length === 0 && (
                            <p className="text-center text-gray-500 py-8">No tasks yet. Add one above!</p>
                        )}
                    </div>
                )}
            </motion.div>
        </div>
    );
}
