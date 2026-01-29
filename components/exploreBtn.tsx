"use client"
import Image from "next/image"

const exploreBtn = () => {
  return (
    <button type="button" id="explore-btn" className="mt-7 mx-auto">
      <a href="#events" className="w-full block">
        Explore Events
          <Image src="/icons/arrow-down.svg" alt="Arrow right" width={24} height={24}></Image>
        </a>
        </button>
  )
}

export default exploreBtn