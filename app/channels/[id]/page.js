'use client';

// app/channels/[id]/page.js
import Link from 'next/link';
import { useState, useEffect } from 'react';

export default function ChannelPage({ params }) {
    const [id, setId] = useState(null);
    const [messages, setMessages] = useState([]);
    const [input, setInput] = useState('');

    useEffect(() => {
        // Unwrap params in useEffect since params is now a Promise
        params.then((unwrappedParams) => {
            setId(unwrappedParams.id);
            // Load messages from localStorage for this channel
            const savedMessages = localStorage.getItem(`channel_${unwrappedParams.id}_messages`);
            if (savedMessages) {
                setMessages(JSON.parse(savedMessages));
            }
        });
    }, [params]);

    // Save messages to localStorage whenever they change
    useEffect(() => {
        if (id !== null) {
            localStorage.setItem(`channel_${id}_messages`, JSON.stringify(messages));
        }
    }, [messages, id]);

    const addMessage = () => {
        if (input.trim()) {
            const newId = Date.now();
            setMessages([...messages, { id: newId, text: input }])
            setInput('');
        }
    }

    const deleteAll = () => {
        setMessages([]);
    }
    
    return (
        <div>
            <h1>Channel ID: {id}</h1>
            <p>This is the unique page for this channel.</p>
            <div className="addMessage">
                <input value={input} onChange={(e) => setInput(e.target.value)} placeholder="type a message" />
                <Button onClick={addMessage} title="send" />
                <hr />
                <div className="messageList">
                    {messages.map(message => (
                        <div key={message.id}>
                            <p>{message.text}</p>
                        </div>
                    ))}
                </div>

                {messages.length > 0 && (
                    <Button onClick={deleteAll} title="Clear Messages" />
                )}
            </div>
            <Link href="/">
                ← back to all channels
            </Link>
        </div>
    );
}

function Button({ title, onClick }) {
    return <button onClick={onClick}>{title ? title : "button"}</button>
}