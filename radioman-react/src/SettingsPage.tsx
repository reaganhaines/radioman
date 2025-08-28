import React, {useRef, useEffect, useState} from 'react';
import './SettingsPage.css';

const SettingsPage: React.FC = () => {
    const [prompt, setPrompt] = useState('');
    const [open, setOpen] = useState(false);
    const [voice, setVoice] = useState('');

    const handleOpen = () => {
        setOpen(!open);
    };


    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        // Handle settings save logic here
        console.log('Prompt:', prompt);
    };

    const textareaRef = useRef<HTMLTextAreaElement>(null);


    useEffect(() => {
    if (textareaRef.current) {
      textareaRef.current.style.height = "auto"; // reset to shrink if text deleted
      textareaRef.current.style.height = textareaRef.current.scrollHeight + "px";
    }
  }, [prompt]);

    return (
        <div className="prompt-panel">
            <form onSubmit={handleSubmit}>
                <h2>Create a personality.</h2>
                <div className="settings-input">
                    <textarea 
                        ref = {textareaRef}
                        id="prompt" 
                        value={prompt} 
                        onChange={e => setPrompt(e.target.value)} 
                        placeholder='Describe a personality to talk to.'
                        rows={1}
                        required
                    />
                    <div className="dropdown">
                        <button type="button" onClick={handleOpen}>{voice === '' ? ("Select Voice") : voice}</button>
                        {open ?(
                            <ul>
                                <li><button type="button" onClick={() => setVoice("Alloy")}>Alloy</button></li>
                                <li><button type="button" onClick={() => setVoice("Ash")}>Ash</button></li>
                                <li><button type="button" onClick={() => setVoice("Ballad")}>Ballad</button></li>
                                <li><button type="button" onClick={() => setVoice("Coral")}>Coral</button></li>
                                <li><button type="button" onClick={() => setVoice("Echo")}>Echo</button></li>
                                <li><button type="button" onClick={() => setVoice("Sage")}>Sage</button></li>
                                <li><button type="button" onClick={() => setVoice("Shimmer")}>Shimmer</button></li>
                                <li><button type="button" onClick={() => setVoice("Verse")}>Verse</button></li>
                            </ul>
                        ) : null}
                    </div>
                </div>
                <button type="submit">Start Session</button>
            </form>
        </div>
    )
}

export default SettingsPage;
