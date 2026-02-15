import React from 'react'
import Link from "next/link";
import Image from "next/image";

const Navbar = () => {
    return (
        <header>
            <nav>
                <Link href='/' >
                    <div className="logo">

                    <p>Dev Event</p>
                    </div>
                </Link>

                <ul>
                    <Link href="/">Home</Link>
                    <Link href="/">Events</Link>
                    <Link href="/">Create Event</Link>

                </ul>
            </nav>
        </header>

    )
}
export default Navbar
