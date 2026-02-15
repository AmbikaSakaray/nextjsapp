import React from 'react';
import Link from 'next/link';
import Image from 'next/image';

// 1. You MUST define this interface so TypeScript knows what these variables are
interface EventProps {
    title: string;
    image: string;
    slug: string;
    location: string;
    date: string;
    time: string;
}

// 2. You MUST link the interface to the component like this: ({ ... } : EventProps)
const EventCard = ({ title, image, slug, location, date, time }: EventProps) => {
    return (
        <Link href={`/events/${slug}`} id="event-card">
            <Image
                src={image}
                alt={title}
                width={410}
                height={300}
                className="poster"
            />

            <div className="flex flex-row gap-2 items-center mt-2">
                <p>{location}</p>
            </div>

            {/* 3. Use curly braces {title} instead of <title> tags */}
            <p className="title mt-1">{title}</p>

            <div className="datetime flex gap-4 mt-1">
                <div className="flex items-center gap-1">
                    <p>{date}</p>
                </div>

                <div className="flex items-center gap-1">
                    <p>{time}</p>
                </div>
            </div>
        </Link>
    );
};

export default EventCard;