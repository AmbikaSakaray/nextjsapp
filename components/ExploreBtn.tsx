"use client";

export default function ExploreBtn() {
    return (
        <div
            style={{
                display: "flex",
                justifyContent: "center",
                margin: "50px 0",
            }}
        >
            <button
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