import React from 'react'

const Card = (props) => {
    console.log(props.elem)
  return (
    <div className="h-full w-[340px] rounded-[2rem] border border-zinc-800/80 bg-gradient-to-b from-zinc-900 via-zinc-900/95 to-zinc-950 p-3.5 font-sans shadow-[0_24px_60px_rgba(0,0,0,0.65)] transition-all duration-300 hover:border-zinc-700/80">
      {/* Upper Image Container */}
      <div className="relative h-[300px] w-full overflow-hidden rounded-3xl bg-zinc-800">
        <img
          src={props.elem.image}
          className="h-full w-full object-cover object-center transition-transform duration-500 hover:scale-105"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-zinc-950/40 via-transparent to-transparent" />
        <div className="absolute top-3.5 left-3.5 rounded-full border border-white/15 bg-zinc-950/60 px-3 py-1 text-xs font-medium tracking-wide text-zinc-100 backdrop-blur-md">
          {props.elem.badge}
        </div>
      </div>

      {/* Lower Details Container */}
      <div className="px-2.5 pt-4 pb-2">
        <h2 className="text-[19px] font-semibold tracking-tight text-zinc-50">
          {props.elem.title}
        </h2>
        <p className="mt-0.5 text-[13px] font-medium text-zinc-400">
          {props.elem.subtitle}
        </p>
        <p className="mt-2.5 text-[12px] leading-relaxed text-zinc-500">
          {props.elem.description}
        </p>

        {/* Price & CTA */}
        <div className="mt-5 flex items-center justify-between">
          <div className="flex flex-col">
            <span className="text-[11px] font-medium uppercase tracking-wider text-zinc-500">
              Price
            </span>
            <span className="text-[19px] font-semibold tracking-tight text-zinc-50">
              ${props.elem.price}
            </span>
          </div>

          <button className="group flex cursor-pointer items-center gap-2.5 rounded-full bg-zinc-100 py-1.5 pl-4 pr-1.5 text-[13px] font-semibold text-zinc-950 shadow-md transition-all duration-200 hover:bg-white active:scale-[0.98]">
            <span>{props.elem.ctaText}</span>
            <span className="flex h-9 w-9 items-center justify-center rounded-full bg-zinc-950 text-zinc-100 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5">
              <svg
                className="h-4 w-4"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2.5"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <path d="M7 17L17 7" />
                <path d="M7 7h10v10" />
              </svg>
            </span>
          </button>
        </div>
      </div>
    </div>
  )
}

export default Card