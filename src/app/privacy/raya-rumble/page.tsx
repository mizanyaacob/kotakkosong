import type { Metadata } from 'next'
import { FloatingShapes } from '@/components/animations/FloatingShapes'

export const metadata: Metadata = {
  title: 'Raya Rumble Privacy Policy',
  description:
    'How the Raya Rumble mobile game uses information: no account, no ads, no purchases, and what Epic Online Services receives to run online play.',
  alternates: { canonical: '/privacy/raya-rumble' },
}

const contactEmail = 'kotakkosong.play@gmail.com'
const effectiveDate = '18 December 2026'

const linkClass = 'font-medium text-soft-black underline decoration-yellow decoration-2 underline-offset-4 hover:bg-yellow/30'

export default function RayaRumblePrivacyPage() {
  return (
    <>
      <section className="relative overflow-hidden bg-soft-black pt-40 pb-20">
        <FloatingShapes count={5} />
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_30%_50%,rgba(255,212,0,0.07)_0%,transparent_60%)]" />
        <div className="relative mx-auto max-w-7xl px-6 lg:px-8">
          <div className="mb-6 flex items-center gap-3">
            <span className="h-px w-8 bg-yellow" />
            <span className="text-xs font-semibold uppercase tracking-widest text-yellow">Privacy Policy</span>
          </div>
          <h1 className="font-heading mb-6 max-w-3xl text-5xl font-bold leading-tight tracking-tight text-white md:text-6xl">
            Raya Rumble <span className="text-yellow">Privacy Policy</span>
          </h1>
          <p className="text-sm text-white/60">Effective date: {effectiveDate}</p>
        </div>
      </section>

      <section className="bg-white py-20">
        <div className="mx-auto max-w-3xl px-6 lg:px-8">
          <div className="space-y-6 text-base leading-relaxed text-soft-black/80">
            <p>
              Raya Rumble (&ldquo;the game&rdquo;) is made by Kotak Kosong (&ldquo;we&rdquo;, &ldquo;us&rdquo;). This
              policy explains what information the game uses, why, and the choices you have. It covers the game on Android,
              iPhone and iPad. We wrote it to match what
              the game really does. If that changes, we will update this page.
            </p>
            <p>
              <strong className="text-soft-black">Contact:</strong>{' '}
              <a href={`mailto:${contactEmail}`} className={linkClass}>
                {contactEmail}
              </a>
            </p>
          </div>

          <div className="my-12 rounded-2xl bg-light-gray p-8">
            <h2 className="font-heading mb-4 text-2xl font-bold text-soft-black">The short version</h2>
            <ul className="list-disc space-y-3 pl-5 text-soft-black/80 marker:text-yellow">
              <li>You do not need to create an account. The game signs you in anonymously.</li>
              <li>The game has no ads, no in-app purchases and no third-party analytics.</li>
              <li>
                To let you play online, the game uses Epic Online Services (EOS), which receives an anonymous device
                sign-in ID, your device model and the details needed to connect you to other players.
              </li>
              <li>
                Other players in your match can see your player name and, because the game connects devices directly,
                your network (IP) address.
              </li>
              <li>The game is for players aged 13 and over.</li>
            </ul>
          </div>

          <div className="space-y-12 text-base leading-relaxed text-soft-black/80">
            <div>
              <h2 className="font-heading mb-4 text-2xl font-bold text-soft-black">What information the game uses</h2>

              <h3 className="mb-2 mt-6 text-lg font-semibold text-soft-black">1. Information you give the game</h3>
              <ul className="list-disc space-y-3 pl-5 marker:text-yellow">
                <li>
                  <strong className="text-soft-black">Player name.</strong> You can choose a name that other players
                  see. If you do not choose one, the game gives you a random name such as &ldquo;Player123&rdquo;.
                  Please do not use your real name, and do not put personal details in it. It is stored on your device
                  and shown to the other players in your match.
                </li>
                <li>
                  <strong className="text-soft-black">Settings and progress.</strong> Your settings (for example sound
                  and controls) and tutorial progress are stored on your device only. We do not receive them.
                </li>
              </ul>

              <h3 className="mb-2 mt-6 text-lg font-semibold text-soft-black">
                2. Information created when you play online
              </h3>
              <p className="mb-3">
                To play with others the game uses Epic Online Services (EOS), a service provided by Epic Games. When
                you play online:
              </p>
              <ul className="list-disc space-y-3 pl-5 marker:text-yellow">
                <li>
                  <strong className="text-soft-black">An anonymous device sign-in.</strong> The game asks EOS to create
                  a &ldquo;device ID&rdquo; credential for your install, and EOS gives your install a Product User ID. The game
                  sends your device model with this request.
                  This lets the game recognise your device during a session without an account. It does not contain
                  your name, email address or phone number.
                </li>
                <li>
                  <strong className="text-soft-black">Lobby and match details.</strong> When you host or join a lobby,
                  EOS holds the information needed to find and join it, such as the lobby code, the network version of the game and
                  the state of the lobby (for example waiting or in a match).
                </li>
                <li>
                  <strong className="text-soft-black">Network connection data.</strong> Online matches connect devices
                  to each other directly (peer to peer), using Epic&rsquo;s relay servers when a direct link is not
                  possible. This means your IP address is visible to Epic&rsquo;s servers and to the other players in
                  your match, as is normal for this kind of connection.
                </li>
              </ul>
              <p className="mt-3">
                Epic Games processes this information under its own privacy policy:{' '}
                <a
                  href="https://www.epicgames.com/site/en-US/privacypolicy"
                  target="_blank"
                  rel="noopener noreferrer"
                  className={linkClass}
                >
                  epicgames.com/site/en-US/privacypolicy
                </a>
                .
              </p>

              <h3 className="mb-2 mt-6 text-lg font-semibold text-soft-black">3. Information the app stores provide</h3>
              <p>
                If you install the game from Google Play or the Apple App Store, Google or Apple may give us general
                information such as install numbers, device models, system versions and crash reports. This does not
                identify you to us.
              </p>
              <p className="mt-3">
                If you join a test version through Apple&rsquo;s TestFlight, Apple also gives us crash reports and any
                feedback or screenshots you choose to send. If we invite you by email, we see the email address we
                invited.
              </p>
            </div>

            <div>
              <h2 className="font-heading mb-4 text-2xl font-bold text-soft-black">What the game does not collect</h2>
              <p>
                The game does not ask for or collect your location, contacts, photos or files, microphone or camera
                recordings, email address, phone number or payment details. It does not show advertising, does not ask to use your
                advertising ID, and does not track you across other apps or websites.
              </p>
            </div>

            <div>
              <h2 className="font-heading mb-4 text-2xl font-bold text-soft-black">Why we use this information</h2>
              <ul className="list-disc space-y-3 pl-5 marker:text-yellow">
                <li>To sign you in and run online matches (device ID, device model, lobby and connection data).</li>
                <li>To show your player name to the other players in your match.</li>
                <li>To keep the game working and fix crashes, using the reports and feedback described above.</li>
              </ul>
              <p className="mt-3">We do not sell your information.</p>
            </div>

            <div>
              <h2 className="font-heading mb-4 text-2xl font-bold text-soft-black">Who can see it</h2>
              <ul className="list-disc space-y-3 pl-5 marker:text-yellow">
                <li>
                  <strong className="text-soft-black">Other players in your match</strong> can see your player name and
                  the network address your device connects from.
                </li>
                <li>
                  <strong className="text-soft-black">Epic Games</strong> receives the information needed to run
                  online play, as described above.
                </li>
                <li>
                  <strong className="text-soft-black">Google or Apple</strong> receives the usual information any app from
                  its store gives it.
                </li>
              </ul>
              <p className="mt-3">
                We do not share information with anyone else, except where the law requires it.
              </p>
            </div>

            <div>
              <h2 className="font-heading mb-4 text-2xl font-bold text-soft-black">How long it is kept</h2>
              <p>
                Your player name, settings and progress stay on your device until you delete the game or clear its
                data. Online sign-in and lobby information is kept by Epic Online Services for as long as
                Epic&rsquo;s own rules say. Lobbies are short-lived and disappear when the match ends.
              </p>
            </div>

            <div>
              <h2 className="font-heading mb-4 text-2xl font-bold text-soft-black">
                Your choices and deleting your data
              </h2>
              <ul className="list-disc space-y-3 pl-5 marker:text-yellow">
                <li>
                  <strong className="text-soft-black">Local data:</strong> uninstalling the game removes your name, settings and progress from your device.
                </li>
                <li>
                  <strong className="text-soft-black">Online data:</strong> if you want the anonymous online ID created
                  for your device removed, email us at{' '}
                  <a href={`mailto:${contactEmail}`} className={linkClass}>
                    {contactEmail}
                  </a>{' '}
                  and say you want your Raya Rumble online data deleted. We will ask Epic to remove it and reply within
                  30 days. Because the ID is anonymous, it may help if you tell us your player name and roughly when
                  you played.
                </li>
                <li>
                  <strong className="text-soft-black">Questions or concerns:</strong> email us at the same address.
                </li>
              </ul>
            </div>

            <div>
              <h2 className="font-heading mb-4 text-2xl font-bold text-soft-black">Children</h2>
              <p>
                Raya Rumble is not directed at children under 13, and we do not knowingly collect information from
                them. If you are a parent or guardian and believe a child under 13 has used the game, email us and we
                will help remove the data.
              </p>
            </div>

            <div>
              <h2 className="font-heading mb-4 text-2xl font-bold text-soft-black">Security</h2>
              <p>
                We do not run our own servers or keep a database of players. Online connections go through Epic Online
                Services. No system is perfectly secure, so we cannot promise absolute security.
              </p>
            </div>

            <div>
              <h2 className="font-heading mb-4 text-2xl font-bold text-soft-black">Changes to this policy</h2>
              <p>
                If we change how the game handles information (for example by adding ads, purchases or analytics), we
                will update this page and the effective date above, and update the game&rsquo;s store listings as needed.
              </p>
            </div>

            <div>
              <h2 className="font-heading mb-4 text-2xl font-bold text-soft-black">Contact</h2>
              <p>
                Kotak Kosong
                <br />
                <a href={`mailto:${contactEmail}`} className={linkClass}>
                  {contactEmail}
                </a>
              </p>
            </div>
          </div>
        </div>
      </section>
    </>
  )
}
