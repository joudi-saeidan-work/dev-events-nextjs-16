export interface Event {
  id: string;
  title: string;
  image: string;
  date: string;
  location: string;
  time: string;
  slug: string;
}

export const events: Event[] = [
  {
    id: "1",
    title: "React Summit 2025",
    image: "/images/event1.png",
    date: "Nov 15-18, 2025",
    location: "Amsterdam, Netherlands",
    time: "9:00 AM - 6:00 PM CET",
    slug: "react-summit-2025",
  },
  {
    id: "2",
    title: "AI Hackathon: Build the Future",
    image: "/images/event2.png",
    date: "Nov 22-24, 2025",
    location: "San Francisco, CA",
    time: "48-hour event",
    slug: "ai-hackathon-build-the-future",
  },
  {
    id: "3",
    title: "JavaScript Conf 2025",
    image: "/images/event3.png",
    date: "Dec 5-7, 2025",
    location: "Austin, Texas",
    time: "10:00 AM - 7:00 PM CST",
    slug: "javascript-conf-2025",
  },
  {
    id: "4",
    title: "DevOps Summit 2025",
    image: "/images/event4.png",
    date: "Dec 12-13, 2025",
    location: "Online",
    time: "8:00 AM - 5:00 PM GMT",
    slug: "devops-summit-2025",
  },
  {
    id: "5",
    title: "Web3 Developer Meetup",
    image: "/images/event5.png",
    date: "Nov 30, 2025",
    location: "New York, NY",
    time: "6:00 PM - 9:00 PM EST",
    slug: "web3-developer-meetup",
  },
  {
    id: "6",
    title: "Next.js Workshop: From Zero to Production",
    image: "/images/event6.png",
    date: "Dec 8, 2025",
    location: "London, UK",
    time: "1:00 PM - 6:00 PM GMT",
    slug: "nextjs-workshop-from-zero-to-production",
  },
];
