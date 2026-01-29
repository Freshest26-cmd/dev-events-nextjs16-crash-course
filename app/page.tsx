import ExploreBtn from "@/components/exploreBtn"
import EventCard from "@/components/EventCard"
import { time } from "console"

const events = [
  {
    title: "React Summit 2025",
    image: "/images/event1.png",
    slug: "react-summit-2025",
    location: "San Francisco, CA, USA",
    date: "2025-09-15",
    time: "10:00 AM - 5:00 PM"
  },
    {
    title: "KubeCon + CloudNativeCon Europe 2026",
    image: "/images/event2.png",
    slug: "kubecon-cloudnativecon-europe-2026",
    location: "Vienna, Austria",
    date: "2026-10-20",
    time: "9:00 AM - 6:00 PM"
  },
    {
    title: "AWS reinvent 2025",
    image: "/images/event3.png",
    slug: "aws-reinvent-2025",
    location: "Las Vegas, NV, USA",
    date: "2025-11-10",
    time: "8:00 AM - 7:00 PM"
    },
    {
    title: "Google I/O 2026",
    image: "/images/event4.png",
    slug: "google-io-2026",
    location: "Mountain View, CA, USA",
    date: "2026-05-18",
    time: "10:00 AM - 6:00 PM"
  },
  {
    title: "Microsoft Build 2025",
    image: "/images/event5.png",
    slug: "microsoft-build-2025",
    location: "Seattle, WA, USA",
    date: "2025-06-02",
    time: "9:00 AM - 5:00 PM"
  },
  {
    title: "JSConf EU 2026",
    image: "/images/event6.png",
    slug: "jsconf-eu-2026",
    location: "Berlin, Germany",
    date: "2026-04-12",
    time: "10:00 AM - 4:00 PM"
  }
]

const page = () => {
  return (
    <>
     <section>
       <h1 className="text-center">The Hub for Every Dev <br /> Event You Can't Miss</h1>
       <p className="text-center mt-5">Hackathons, Meetups, and Conferences, All in One Place</p>
       <ExploreBtn />
       <div className="mt-20 space-y-7">
          <h3>Featured Events</h3>

          <ul className="events">
            {events.map((event, index) => (
              <li key={index}>
                <EventCard title={event.title} image={event.image}  slug={event.slug} location={event.location} date={event.date} time={event.time}/>
              </li>
            ))}
          </ul>
       </div>
     </section>
    </>
  )
}

export default page