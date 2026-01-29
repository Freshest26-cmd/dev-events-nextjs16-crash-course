import Link from "next/link"
import Image from "next/image" 

interface Props {
  title: string;
  image: string;
  slug: string;
  location: string;
  date: string;
  time: string;
}

const EventCard = ({ title, image, slug, location, date, time }: Props) => {
  return (
    <Link href={`/events`}>
      <Image src={image} alt={title} width={410} height={300} className="poster"></Image>
      <div className="flex flex-row gap-2">
        <Image src="/icons/pin.svg" alt="location" width={14} height={14}></Image>
        <p>{location}</p>
      </div>
      <div className="flex flex-row gap-2">
        <Image src="/icons/calendar.svg" alt="date" width={14} height={14}></Image>
        <p>{date}</p>
      </div>
      <div className="flex flex-row gap-2">
        <Image src="/icons/clock.svg" alt="time" width={14} height={14}></Image>
        <p>{time}</p>
      </div>
      <p>{title}</p>
    </Link>
  )
}

export default EventCard