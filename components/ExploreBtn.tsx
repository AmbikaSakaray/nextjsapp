"use client";

import posthog from "posthog-js";

export default function ExploreBtn() {
    const handleClick = () => {
        posthog.capture("explore_events_clicked", {
            button_text: "Explore Events",
            location: "homepage_hero",
        });
    };

    return (
        <div
            style={{
                display: "flex",
                justifyContent: "center",
                margin: "50px 0",
            }}
        >
            <button
                onClick={handleClick}
                style={{
                    padding: "16px 48px",
                    fontSize: "20px",
                    borderRadius: "12px",
                    backgroundColor: "#2563eb",
                    color: "white",
                    border: "none",
                    cursor: "pointer",
                }}
            >
                Explore Events →
            </button>
        </div>
    );
}