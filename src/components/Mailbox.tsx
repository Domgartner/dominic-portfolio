import type { Ref } from "react";

/**
 * The mailbox on its planet. The door and the flag are strips of frames laid
 * over the picture, and the CSS steps through them to open and close.
 */
export default function Mailbox({
  open,
  flag,
  skyRef,
  boxRef,
}: {
  open: boolean;
  flag: boolean;
  skyRef: Ref<HTMLDivElement>;
  boxRef: Ref<HTMLDivElement>;
}) {
  return (
    <div
      ref={skyRef}
      aria-hidden
      className="absolute bottom-0 -left-[60px] aspect-[8/5] w-[480px] bg-[url(/planet/postbox.webp)] bg-cover [mask-image:linear-gradient(#0000,#000_35%),linear-gradient(90deg,#000_65%,#0000)] [mask-composite:intersect] md:left-[calc(15vw-0.31*var(--sky))] md:w-(--sky) md:[--sky:min(90vw,150svh)] lg:left-[calc(20vw-0.31*var(--sky))] lg:[--sky:min(108vw,190svh)]"
    >
      <div
        ref={boxRef}
        data-moved={open}
        className="mailbox-part top-[43.556%] left-[22.222%] h-[16.889%] w-[10.556%] scroll-my-24 bg-[url(/planet/postbox-door.webp)] [--first:0.1678%] [--last:99.8322%] [--strip:1354.737%]"
      />
      <div
        data-moved={flag}
        className="mailbox-part top-[40.889%] left-[32.778%] h-[16%] w-[6.111%] bg-[url(/planet/postbox-flag.webp)] [--first:0.1767%] [--last:99.8233%] [--strip:1357.778%]"
      />
    </div>
  );
}
