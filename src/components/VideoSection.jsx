import { useEffect, useRef, useState } from 'react'

const YT_VIDEO_ID = 'E1czmX6bjFA'

function formatTime(s) {
  if (!isFinite(s)) return '00:00'
  const m = Math.floor(s / 60)
  const sec = Math.floor(s % 60)
  return `${String(m).padStart(2, '0')}:${String(sec).padStart(2, '0')}`
}

export default function VideoSection() {
  const playerRef = useRef(null)
  const [player, setPlayer] = useState(null)
  const [isPlaying, setIsPlaying] = useState(false)
  const [isMuted, setIsMuted] = useState(true)
  const [current, setCurrent] = useState(0)
  const [duration, setDuration] = useState(0)
  const intervalRef = useRef(null)

  useEffect(() => {
    const init = () => {
      const p = new window.YT.Player(playerRef.current, {
        videoId: YT_VIDEO_ID,
        playerVars: {
          start: 10,
          controls: 0,
          rel: 0,
          modestbranding: 1,
          fs: 0,
          iv_load_policy: 3,
          playsinline: 1,
          autoplay: 0,
        },
        events: {
          onReady: (e) => {
            try {
              setDuration(e.target.getDuration())
              e.target.mute()
              setIsMuted(true)
              const iframe = e.target.getIframe()
              iframe.setAttribute('allow', 'autoplay; fullscreen; picture-in-picture')
            } catch { /* no-op */ }
          },
          onStateChange: (e) => {
            const YT = window.YT
            if (e.data === YT.PlayerState.PLAYING) {
              setIsPlaying(true)
              if (!intervalRef.current) {
                intervalRef.current = setInterval(() => {
                  try {
                    setCurrent(e.target.getCurrentTime())
                    setDuration(e.target.getDuration())
                  } catch { /* no-op */ }
                }, 250)
              }
            } else if (
              e.data === YT.PlayerState.PAUSED ||
              e.data === YT.PlayerState.ENDED ||
              e.data === YT.PlayerState.BUFFERING
            ) {
              setIsPlaying(false)
              if (intervalRef.current) {
                clearInterval(intervalRef.current)
                intervalRef.current = null
              }
            }
          },
        },
      })
      setPlayer(p)
    }

    if (window.YT && window.YT.Player) {
      init()
    } else {
      const tag = document.createElement('script')
      tag.src = 'https://www.youtube.com/iframe_api'
      document.body.appendChild(tag)
      window.onYouTubeIframeAPIReady = () => init()
    }

    return () => {
      if (intervalRef.current) clearInterval(intervalRef.current)
      try {
        if (player && player.destroy) player.destroy()
      } catch { /* no-op */ }
    }
  }, []) // eslint-disable-line react-hooks/exhaustive-deps

  const togglePlay = () => {
    if (!player) return
    if (isPlaying) player.pauseVideo()
    else player.playVideo()
  }

  const toggleMute = () => {
    if (!player) return
    if (isMuted) {
      player.unMute()
      setIsMuted(false)
    } else {
      player.mute()
      setIsMuted(true)
    }
  }

  return (
    <section className="relative w-screen h-screen overflow-hidden">
      {/* Video container */}
      <div className="absolute inset-3 md:inset-6 lg:inset-8 yt-cover rounded-xl md:rounded-2xl overflow-hidden shadow-[0_10px_30px_rgba(0,0,0,0.15)]">
        <div ref={playerRef} className="w-full h-full"></div>
      </div>

      {/* Overlay UI */}
      <div className="absolute inset-3 md:inset-6 lg:inset-8 z-10 pointer-events-none">
        {/* Top controls */}
        <div className="flex items-start justify-between px-4 md:px-6 pt-4">
          <button
            onClick={toggleMute}
            className="pointer-events-auto bg-white/90 text-gray-900 rounded-md px-3 py-1.5 text-xs md:text-sm shadow hover:bg-white transition"
          >
            {isMuted ? 'Sound off' : 'Sound on'}
          </button>

          <a
            href={`https://www.youtube.com/watch?v=${YT_VIDEO_ID}&t=10s`}
            target="_blank"
            rel="noreferrer"
            className="pointer-events-auto bg-white/90 rounded-md px-3 py-1.5 text-xs md:text-sm shadow hover:bg-white transition inline-flex items-center gap-2"
          >
            Check on YouTube <span>↗</span>
          </a>
        </div>

        {/* Center play/pause */}
        <div className="absolute inset-0 flex items-center justify-center">
          <button
            onClick={togglePlay}
            className="pointer-events-auto h-16 w-16 md:h-20 md:w-20 rounded-full bg-white/95 shadow-lg flex items-center justify-center hover:scale-105 transition"
            aria-label={isPlaying ? 'Pause video' : 'Play video'}
          >
            {isPlaying ? (
              <svg width="22" height="22" viewBox="0 0 24 24" fill="none">
                <rect x="6" y="5" width="4" height="14" fill="#111" />
                <rect x="14" y="5" width="4" height="14" fill="#111" />
              </svg>
            ) : (
              <svg width="26" height="26" viewBox="0 0 24 24" fill="#111">
                <polygon points="8,5 19,12 8,19" />
              </svg>
            )}
          </button>
        </div>

        {/* Timeline indicators */}
        <div className="absolute bottom-2 left-3 text-white/90 text-[10px] md:text-xs drop-shadow">
          {formatTime(current)}
        </div>
        <div className="absolute bottom-2 right-3 text-white/90 text-[10px] md:text-xs drop-shadow">
          {formatTime(duration)}
        </div>
        <div className="absolute bottom-4 left-1/2 -translate-x-1/2 text-white/80 text-lg select-none">
          ••
        </div>
      </div>
    </section>
  )
}