"use client";

import React from 'react'
import Link from "next/link";
import posthog from 'posthog-js';

const Navbar = () => {
    const handleNavClick = (linkName: string, href: string) => {
        posthog.capture("nav_link_clicked", {
            link_name: linkName,
            link_href: href,
            location: "navbar",
        });
    };

    return (
        <header>
            <nav>
                <Link href='/' onClick={() => handleNavClick("Logo", "/")}>
                    <div className="logo">

                    <p>Dev Event</p>
                    </div>
                </Link>

                <ul>
                    <Link href="/" onClick={() => handleNavClick("Home", "/")}>Home</Link>
                    <Link href="/" onClick={() => handleNavClick("Events", "/")}>Events</Link>
                    <Link href="/" onClick={() => handleNavClick("Create Event", "/")}>Create Event</Link>

                </ul>
            </nav>
        </header>

    )
}
export default Navbar
