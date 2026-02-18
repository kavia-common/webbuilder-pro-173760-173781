import React from 'react';

// PUBLIC_INTERFACE
export default function EditorPage() {
    /** Drag-and-drop editor placeholder. */
    return (
        <div className="retro-grid retro-grid--2">
            <section className="retro-card">
                <h1 className="retro-h1">Editor</h1>
                <p className="retro-p" style={{ marginTop: 10 }}>
                    Component palette, page tree, and properties inspector will live here.
                </p>
                <p className="retro-p" style={{ marginTop: 10 }}>
                    Live collaboration will use WebSocket endpoints once available from backend.
                </p>
            </section>

            <section className="retro-card">
                <h2 className="retro-h2">Canvas (placeholder)</h2>
                <div
                    className="retro-card"
                    style={{
                        background: 'linear-gradient(180deg, rgba(59,130,246,0.06), rgba(6,182,212,0.05))',
                        minHeight: 260,
                    }}
                >
                    <p className="retro-p">
                        Drop components here. Preview will render the current page structure.
                    </p>
                </div>
            </section>
        </div>
    );
}
