import React, { useEffect, useState } from 'react'
import './CardDeck.css'
import image1 from '../../data/me-pics/IMG_2322.jpg'
import image2 from '../../data/me-pics/IMG_2323.jpg'
import image3 from '../../data/me-pics/eating.jpg'
import image4 from '../../data/me-pics/bbq.PNG'
import image5 from '../../data/me-pics/IMG_2321.PNG'
import image6 from '../../data/me-pics/flight.jpg'
import image7 from '../../data/me-pics/link.jpg'
import image8 from '../../data/me-pics/tree.jpg'


// Array of your actual images with captions
const myImages = [
  { src: image1, caption: "Professional headshot" },
  { src: image2, caption: "Coding session" },
  { src: image3, caption: "Totally campus food" },
  { src: image4, caption: "Andy's BBQ!" },
  { src: image5, caption: "Grover the mini snowman" },
  { src: image6, caption: "POV TSA took my laptop" },
  { src: image7, caption: "Just my LinkedIn photo" },
  { src: image8, caption: "Me touching grass (RARE)" }
]

const CardDeck = () => {
  const [currentIndex, setCurrentIndex] = useState(0)

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentIndex((prevIndex) => (prevIndex + 1) % myImages.length)
    }, 3000) // Change image every 3 seconds

    return () => clearInterval(interval)
  }, [])

  return (
    <div className="image-carousel">
      <div className="image-container">
        {myImages.map((imageData, index) => (
          <div
            key={index}
            className={`carousel-image ${index === currentIndex ? 'active' : ''}`}
            style={{
              backgroundImage: `url(${imageData.src})`
            }}
          >
            <div className="image-caption">
              {imageData.caption}
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}

export default CardDeck
