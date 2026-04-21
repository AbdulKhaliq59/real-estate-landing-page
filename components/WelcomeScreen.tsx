'use client'

import { useEffect, useState } from 'react'
import { motion } from 'framer-motion'

export default function WelcomeScreen({ onComplete }: { onComplete: () => void }) {
  const [isComplete, setIsComplete] = useState(false)

  useEffect(() => {
    const timer = setTimeout(() => {
      setIsComplete(true)
      onComplete()
    }, 3000)
    return () => clearTimeout(timer)
  }, [onComplete])

  return (
    <motion.div
      initial={{ opacity: 1 }}
      animate={isComplete ? { opacity: 0 } : { opacity: 1 }}
      transition={{ duration: 0.8 }}
      className="fixed inset-0 z-50 flex items-center justify-center bg-[#F3F4F6] dark:bg-[#0F172A] transition-colors duration-300"
    >
      <motion.div
        initial={{ opacity: 0, scale: 0.8 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.6, ease: 'easeOut' }}
        className="w-72"
      >
        <svg
          xmlns="http://www.w3.org/2000/svg"
          xmlnsXlink="http://www.w3.org/1999/xlink"
          viewBox="0 0 428 123"
          width="428"
          height="123"
          preserveAspectRatio="xMidYMid meet"
          style={{ width: '100%', height: '100%' }}
        >
          <defs>
            <clipPath id="__lottie_element_2">
              <rect width="428" height="123" x="0" y="0" />
            </clipPath>
            <clipPath id="__lottie_element_4">
              <path d="M0,0 L441,0 L441,705 L0,705z" />
            </clipPath>
            <clipPath id="__lottie_element_8">
              <path d="M0,0 L441,0 L441,705 L0,705z" />
            </clipPath>
            <filter id="__lottie_element_10" x="-100%" y="-100%" width="300%" height="300%">
              <feGaussianBlur result="filter_result_0" stdDeviation="11.43 11.43" edgeMode="wrap" />
            </filter>

            {/* Brand amber gradient replacing original purple */}
            <linearGradient id="__lottie_element_14" spreadMethod="pad" gradientUnits="userSpaceOnUse"
              x1="7.38" y1="124.23" x2="448.54" y2="124.23">
              <stop offset="18%" stopColor="rgb(251,191,36)" />
              <stop offset="51%" stopColor="rgb(245,158,11)" />
              <stop offset="74%" stopColor="rgb(217,119,6)" />
              <stop offset="100%" stopColor="rgb(180,83,9)" />
            </linearGradient>

            <g id="__lottie_element_11">
              <g id="141" style={{ display: 'block' }} transform="matrix(1,0,0,1,0,0)" opacity="1">
                <g opacity="1" transform="matrix(1,0,0,1,220.54,353.08)">
                  <path fill="url(#__lottie_element_14)" fillOpacity="1" d="M-128.14,352.69 C-124.68,338.42 -121.82,323.97 -117.65,309.91 C-102.54,258.91 -86.94,208.07 -71.65,157.13 C-62.36,126.22 -53.53,95.13 -43.91,64.37 C-41.29,55.96 -43.52,53.67 -51.77,52.77 C-105.11,46.97 -158.4,40.77 -211.7,34.68 C-214.12,34.4 -216.51,33.85 -220.56,33.12 C-218.89,29.69 -218.08,26.51 -216.15,24.32 C-174.49,-22.7 -132.757,-69.657 -90.95,-116.55 C-41.617,-171.99 7.717,-227.41 57.05,-282.81 C76.517,-304.643 96.127,-326.347 115.88,-347.92 C117.88,-350.09 120.88,-351.3 123.45,-352.92 C123.45,-352.92 125.6,-351.33 125.6,-351.33 C122.77,-340.79 120.22,-330.17 117.07,-319.73 C92.23,-237.27 67.293,-154.837 42.26,-72.43 C40.26,-65.75 41.74,-62.59 48.85,-61.83 C84.697,-57.983 120.537,-54.047 156.37,-50.02 C175.363,-47.9 194.343,-45.693 213.31,-43.4 C215.31,-43.16 217.16,-42.19 220.56,-41.08 C214.48,-33.29 209.46,-26.08 203.65,-19.53 C140.363,51.49 76.993,122.453 13.54,193.36 C-30.953,243.207 -75.363,293.13 -119.69,343.13 C-122.28,346.05 -124.1,349.64 -126.28,352.92 C-126.28,352.92 -128.14,352.69 -128.14,352.69z" />
                </g>
              </g>
            </g>

            <linearGradient id="__lottie_element_21" spreadMethod="pad" gradientUnits="userSpaceOnUse"
              x1="7.38" y1="124.23" x2="448.54" y2="124.23">
              <stop offset="0%" stopColor="rgb(253,230,138)" />
              <stop offset="18%" stopColor="rgb(251,191,36)" />
              <stop offset="51%" stopColor="rgb(245,158,11)" />
              <stop offset="74%" stopColor="rgb(217,119,6)" />
              <stop offset="100%" stopColor="rgb(180,83,9)" />
            </linearGradient>

            <linearGradient id="__lottie_element_25" spreadMethod="pad" gradientUnits="userSpaceOnUse"
              x1="-226" y1="-105" x2="100" y2="0">
              <stop offset="0%" stopColor="rgb(253,230,138)" />
              <stop offset="50%" stopColor="rgb(245,158,11)" />
              <stop offset="100%" stopColor="rgb(180,83,9)" />
            </linearGradient>

            <g id="__lottie_element_18">
              <g id="27" style={{ display: 'block' }} transform="matrix(1,0,0,1,0,0)" opacity="1">
                <g opacity="1" transform="matrix(1,0,0,1,220.54,353.08)">
                  <path fill="url(#__lottie_element_21)" fillOpacity="1" d="M-128.14,352.69 C-124.68,338.42 -121.82,323.97 -117.65,309.91 C-102.54,258.91 -86.94,208.07 -71.65,157.13 C-62.36,126.22 -53.53,95.13 -43.91,64.37 C-41.29,55.96 -43.52,53.67 -51.77,52.77 C-105.11,46.97 -158.4,40.77 -211.7,34.68 C-214.12,34.4 -216.51,33.85 -220.56,33.12 C-218.89,29.69 -218.08,26.51 -216.15,24.32 C-174.49,-22.7 -132.757,-69.657 -90.95,-116.55 C-41.617,-171.99 7.717,-227.41 57.05,-282.81 C76.517,-304.643 96.127,-326.347 115.88,-347.92 C117.88,-350.09 120.88,-351.3 123.45,-352.92 C123.45,-352.92 125.6,-351.33 125.6,-351.33 C122.77,-340.79 120.22,-330.17 117.07,-319.73 C92.23,-237.27 67.293,-154.837 42.26,-72.43 C40.26,-65.75 41.74,-62.59 48.85,-61.83 C84.697,-57.983 120.537,-54.047 156.37,-50.02 C175.363,-47.9 194.343,-45.693 213.31,-43.4 C215.31,-43.16 217.16,-42.19 220.56,-41.08 C214.48,-33.29 209.46,-26.08 203.65,-19.53 C140.363,51.49 76.993,122.453 13.54,193.36 C-30.953,243.207 -75.363,293.13 -119.69,343.13 C-122.28,346.05 -124.1,349.64 -126.28,352.92 C-126.28,352.92 -128.14,352.69 -128.14,352.69z" />
                </g>
              </g>
            </g>

            <mask id="__lottie_element_11_1" style={{ maskType: 'alpha' }}>
              <use xlinkHref="#__lottie_element_11" />
            </mask>
            <mask id="__lottie_element_18_1" style={{ maskType: 'alpha' }}>
              <use xlinkHref="#__lottie_element_18" />
            </mask>

            <linearGradient id="__lottie_element_29" spreadMethod="pad" gradientUnits="userSpaceOnUse"
              x1="-207.64" y1="-23.81" x2="175.22" y2="10.46">
              <stop offset="0%" stopColor="rgb(253,230,138)" />
              <stop offset="50%" stopColor="rgb(245,158,11)" />
              <stop offset="100%" stopColor="rgb(180,83,9)" />
            </linearGradient>
          </defs>

          <g clipPath="url(#__lottie_element_2)">
            {/* Handwriting path */}
            <g id="201" transform="matrix(1,0,0,1,-6.415,-5.654)" opacity="1" style={{ display: 'block' }}>
              <g opacity="1" transform="matrix(1,0,0,1,217.377,69.099)">
                <motion.path
                  stroke="url(#__lottie_element_29)"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  fillOpacity="0"
                  strokeOpacity="1"
                  strokeWidth="9"
                  d="M-187.452,-42.737 C-187.452,-42.737 -194.876,41.341 -174.88,37.534 C-160.604,34.815 -150.861,-18.684 -150.861,-18.684 C-150.861,-18.684 -158.308,40.671 -139.413,37.589 C-124.335,35.129 -95.863,-42.443 -115.605,-41.153 C-127.671,-40.365 -127.003,16.879 -102.747,24.964 C-87.5,30.047 -71.828,19.784 -71.062,8.04 C-70.179,-5.502 -88.55,-7.79 -94.21,9.061 C-99.414,24.556 -90.415,43.418 -70.73,37.677 C-42.63,29.482 -26.705,-13.731 -25.253,-28.982 C-23.721,-45.067 -35.466,-46.599 -42.615,-32.301 C-49.293,-18.945 -60.282,38.678 -36.232,38.678 C-22.97,38.678 -16.117,10.383 -2.148,2.178 C7.77,-3.647 14.547,-2.029 14.547,-2.029 C14.547,-2.029 -8.324,-0.73 -12.773,17.608 C-14.931,26.504 -5.801,46.599 15.027,35.678 C34.382,25.529 27.606,2.376 51.708,-0.699 C61.488,-1.946 67.989,9.975 67.342,18.38 C66.449,29.997 55.47,39.827 44.619,38.295 C34.707,36.896 28.359,22.842 32.236,14.423 C38.335,1.178 45.491,-0.19 51.708,-0.699 C66.853,-1.938 71.06,18.604 79.124,17.623 C87.008,16.664 92.418,5.764 92.418,5.764 C92.418,5.764 86.665,37.388 86.665,37.388 C86.665,37.388 98.219,1.19 107.665,2.07 C118.394,3.07 111.858,35.834 111.858,35.834 C111.858,35.834 122.473,0.994 133.077,2.635 C145.509,4.559 127.415,31.733 138.465,37.258 C150.888,43.47 178.595,20.299 179.361,8.554 C180.245,-4.988 161.872,-7.276 156.212,9.575 C151.659,23.134 159.988,38.803 175.587,38.838 C184.753,38.858 194.331,32.393 197.275,30.196"
                  initial={{ pathLength: 0, opacity: 0 }}
                  animate={{ pathLength: 1, opacity: 1 }}
                  transition={{ duration: 1.8, ease: 'easeInOut', delay: 0.3 }}
                />
              </g>
            </g>

            {/* Logo mark */}
            <g id="202" clipPath="url(#__lottie_element_4)" style={{ display: 'block' }}
              transform="matrix(0.04,0,0,0.04,252.18,67.4)" opacity="1">
              <g mask="url(#__lottie_element_18_1)" style={{ display: 'block' }}>
                <g id="28" transform="matrix(1,0,0,1,220.5,357.151)" opacity="1">
                  <path fill="url(#__lottie_element_25)" fillOpacity="1"
                    d="M225.15,-356.5 C225.15,-356.5 225.15,359.88 225.15,359.88 C225.15,359.88 -224.5,359.88 -224.5,359.88 C-224.5,359.88 -224.5,-356.5 -224.5,-356.5 C-224.5,-356.5 225.15,-356.5 225.15,-356.5z" />
                  <g opacity="1" transform="matrix(1,0,0,1,0.324,1.688)">
                    <path fill="rgb(253,230,138)" fillOpacity="0.3"
                      d="M224.824,-358.188 C224.824,-358.188 224.824,358.188 224.824,358.188 C224.824,358.188 -224.824,358.188 -224.824,358.188 C-224.824,358.188 -224.824,-358.188 -224.824,-358.188 C-224.824,-358.188 224.824,-358.188 224.824,-358.188z" />
                  </g>
                </g>
              </g>

              <g id="152" clipPath="url(#__lottie_element_8)" filter="url(#__lottie_element_10)"
                style={{ display: 'block' }} transform="matrix(1,0,0,1,0,0)" opacity="1">
                <g mask="url(#__lottie_element_11_1)" style={{ display: 'block' }}>
                  <g id="140" transform="matrix(1.636,0,0,1,586.282,352.5)" opacity="0.17">
                    <g opacity="1" transform="matrix(1,0,0,1,-90.547,49.695)">
                      <path fill="rgb(253,230,138)" fillOpacity="1"
                        d="M55.953,-394.196 C55.953,-394.196 55.953,394.196 55.953,394.196 C55.953,394.196 -55.953,394.196 -55.953,394.196 C-55.953,394.196 -55.953,-394.196 -55.953,-394.196 C-55.953,-394.196 55.953,-394.196 55.953,-394.196z" />
                    </g>
                  </g>
                </g>
              </g>
            </g>
          </g>
        </svg>
      </motion.div>
    </motion.div>
  )
}
