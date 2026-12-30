import { useEffect, useState } from 'react'
import Icon from './Icon.tsx'
import styles from './prototype.module.css'

// Made up until a weather service is picked
const weather = { degrees: 20, sky: 'drizzle' }
const timeFormat = new Intl.DateTimeFormat('en-NZ', {
  timeZone: 'Pacific/Auckland',
  hour: 'numeric',
  minute: '2-digit',
  second: '2-digit',
  hour12: true,
})

function LocalTime() {
  const [now, setNow] = useState(() => new Date())

  useEffect(() => {
    const ticker = window.setInterval(() => setNow(new Date()), 1000)
    return () => window.clearInterval(ticker)
  }, [])

  return (
    <time className={styles.unbroken} dateTime={now.toISOString()}>
      {Array.from(timeFormat.format(now), (character, index) =>
        /\d/.test(character) ? (
          <span key={index} className={styles.digit}>
            {character}
          </span>
        ) : (
          character
        ),
      )}
    </time>
  )
}

export default function LiveFooter() {
  return (
    <span>
      <span className={styles.visuallyHidden}>Based in </span>
      <span className={styles.unbroken}>
        <Icon name="house" />
        Auckland, {weather.degrees}°<span className={styles.footerSky}> and {weather.sky}</span>
      </span>
      , <LocalTime />
    </span>
  )
}
