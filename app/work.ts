
export type EventItem = {
    image: string;
    title: string;
    slug: string;
    location: string;
    date: string;
    time: string;
};

// Export an array of events
export const events: EventItem[] = [
    {
        image: "/logo1.jpg",
        title: "Tech Innovators Conference 2026",
        slug: "tech-innovators-2026",
        location: "New York, USA",
        date: "2026-03-15",
        time: "10:00 AM",
    },
    {
        image: "/logo2.jpg",
        title: "AI & Future Summit 2026",
        slug: "ai-future-summit-2026",
        location: "London, UK",
        date: "2026-04-01",
        time: "11:00 AM",
    },
    {
        image: "/logo3.jpg",
        title: "Startup Expo 2026",
        slug: "startup-expo-2026",
        location: "Bangalore, India",
        date: "2026-05-12",
        time: "09:30 AM",
    },
    {
        image: "/logo4.jpg",
        title: "Web Development Bootcamp 2026",
        slug: "web-dev-bootcamp-2026",
        location: "Berlin, Germany",
        date: "2026-06-01",
        time: "10:00 AM",
    },
    {
        image: "/logo5.jpg",
        title: "Google Cloud Next 2026",
        slug: "google-cloud-next-2026",
        location: "San Jose, CA, USA",
        date: "2026-04-07",
        time: "09:00 AM",
    },
    {
        image: "/logo6.jpg",
        title: "ETHGlobal Hackathon: Paris 2026",
        slug: "ethglobal-paris-2026",
        location: "Paris, France",
        date: "2026-07-10",
        time: "10:00 AM",
    },
    {
        image: "/Universe_Outside.jpg",
        title: "Open Source Summit North America 2026",
        slug: "oss-na-2026",
        location: "Vancouver, Canada",
        date: "2026-06-22",
        time: "09:30 AM",
    },
];