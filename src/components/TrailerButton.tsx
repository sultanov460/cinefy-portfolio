"use client";
import { useRef, useState } from "react";
import { FaPlay, FaXmark } from "react-icons/fa6";

interface TrailerProps {
  videoKey: string;
  name: string;
  thumbnail?: boolean;
}

export function TrailerButton({ videoKey, name, thumbnail }: TrailerProps) {
  const dialog = useRef<HTMLDialogElement>(null);
  const [open, setOpen] = useState(false);

  const show = () => {
    setOpen(true);
    dialog.current?.showModal();
  };

  return (
    <>
      {thumbnail ? (
        <button type="button" onClick={show} className="group w-full text-left">
          <span className="relative block aspect-video overflow-hidden rounded-lg bg-panel">
            <img
              src={`https://i.ytimg.com/vi/${videoKey}/hqdefault.jpg`}
              alt=""
              loading="lazy"
              className="size-full object-cover transition-transform duration-700 ease-out-soft group-hover:scale-105"
            />
            <span className="absolute bottom-3 left-3 grid size-12 place-items-center rounded-md bg-primary text-black transition-transform duration-300 group-hover:scale-110">
              <FaPlay />
            </span>
          </span>
          <span className="mt-3 block truncate font-bold group-hover:text-primary">
            {name}
          </span>
        </button>
      ) : (
        <button type="button" onClick={show} className="btn btn-main">
          <FaPlay size={14} /> Watch trailer
        </button>
      )}
      <dialog
        ref={dialog}
        aria-label={name}
        onClose={() => setOpen(false)}
        onClick={(e) => e.target === e.currentTarget && dialog.current?.close()}
        className="w-[min(94vw,1200px)] bg-transparent text-white"
      >
        <button
          type="button"
          onClick={() => dialog.current?.close()}
          aria-label="Close trailer"
          className="mb-2 ml-auto grid size-11 place-items-center rounded-md bg-white/12 transition hover:bg-white/25"
        >
          <FaXmark size={20} />
        </button>
        {open && (
          <iframe
            src={`https://www.youtube-nocookie.com/embed/${videoKey}?autoplay=1&rel=0`}
            title={name}
            allow="autoplay; encrypted-media; picture-in-picture; fullscreen"
            allowFullScreen
            className="aspect-video w-full rounded-lg bg-black"
          />
        )}
      </dialog>
    </>
  );
}
