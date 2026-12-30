import type { ReactNode } from 'react'
import ChangingRole from './ChangingRole.tsx'
import styles from './prototype.module.css'
import { mainRole } from './roles.ts'

function IntroText({ role }: { role: ReactNode }) {
  return (
    <>
      I’m Rohan, a {role} based in Aotearoa, New Zealand. I work mostly in .NET and React, and I
      like the parts of the job where an idea turns into something a person can use.
    </>
  )
}

export function About() {
  return (
    <>
      <p className={styles.intro}>
        <span>
          <IntroText role={<ChangingRole />} />
        </span>
        <span className={styles.introSpace} aria-hidden="true">
          <IntroText role={<span className={styles.role}>{mainRole}</span>} />
        </span>
      </p>
      <p>
        I came to software after five years in marketing and advertising. I taught myself to code
        over two years, then finished the full time programme at{' '}
        <a href="https://devacademy.co.nz">Dev Academy Aotearoa</a>.
      </p>
      <p>
        Away from the keyboard I’m usually out fishing, at the gym or brewing the next batch of home
        brew.
      </p>
    </>
  )
}
