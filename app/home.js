'use client';
import { useState, useEffect } from "react";
import Link from 'next/link';

export default function Home() {
    // states
    const [input, setInput] = useState('');
    const [channels, setChannels] = useState([])
    const [isLoaded, setIsLoaded] = useState(false);

    useEffect(() => {
        const saved = localStorage.getItem('my_channels');
        if (saved) {
            setChannels(JSON.parse(saved));
        }
        setIsLoaded(true);
    }, []);

    useEffect(() => {
        if (isLoaded) {
            localStorage.setItem('my_channels', JSON.stringify(channels));
        }
    }, [channels, isLoaded]);

    //functions

    const addChannel = () => {
        const newId = Date.now();
        setChannels([...channels, { id: newId, name: input }])
        setInput('');
    }

    const deleteAll = () => {
        if (confirm("are you sure you want to delete all channels? this action cannot be undone.")) {
            setChannels([]);
            localStorage.removeItem('my_channels');
        }
    }

    return (
        <div className="main">
            <Header title="study website name" />
            <br />
            <div className="addChannel">
                <input value={input} onChange={(e) => setInput(e.target.value)} placeholder="enter channel name" />
                <Button onClick={addChannel} title="add channel" />
                <hr />
                <div className="channelList">
                    {channels.map(channel => (
                        <div key={channel.id}>
                            <Link href={`/channels/${channel.id}`}>
                                <h5>{channel.name}</h5>
                            </Link>
                        </div>
                    ))}
                </div>

                {channels.length > 0 && (
                    <Button onClick={deleteAll} title="Clear Channels" />
                )}
            </div>
        </div>
    )
}

function Header({ title }) {
    console.log(title)
    return <h1>{title ? title : "Generic title ig"}</h1>
}

function Button({ title, onClick }) {
    return <button onClick={onClick}>{title ? title : "button"}</button>
}