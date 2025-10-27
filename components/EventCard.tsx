"use client";

import Image from "next/image";
import Link from "next/link";

interface CardProps {
  title: string;
  image: string;
  date: string;
  slug: string;
  location: string;
  time: string;
}
const EventCard = ({ title, image, slug, date, location, time }: CardProps) => {
  return (
    <Link href="/events" id="event-card">
      <Image
        src={image}
        alt={title}
        width={410}
        height={300}
        className="poster"
      />
      <div className="flex gap-2">
        <Image src="/icons/pin.svg" alt="location" width={14} height={14} />
        <p>{location}</p>
      </div>

      <p className="title text-left">{title}</p>

      <div className="datetime">
        <div className="flex gap-2">
          <Image src="/icons/calendar.svg" alt="date" width={14} height={14} />
          <p>{date}</p>
        </div>
        <div className="flex gap-2">
          <Image src="/icons/clock.svg" alt="time" width={14} height={14} />
          <p>{time}</p>
        </div>
      </div>
    </Link>
  );
};

export default EventCard;
