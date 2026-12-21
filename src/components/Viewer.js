import React, { forwardRef, useImperativeHandle, useRef, useState } from "react";
import { Cross, Left, Right } from "./icons";

/*
 * A full-screen picture viewer on the native dialog, which already traps focus,
 * closes on Escape and hands focus back to the picture that opened it. The
 * parent calls open(index) through the ref.
 */
const Viewer = forwardRef(function Viewer({ items }, ref) {
  const dialog = useRef(null);
  const [current, setCurrent] = useState(null);
  const count = items.length;
  const shown = current === null ? null : items[current];
  const move = (index) => setCurrent((index + count) % count);

  useImperativeHandle(ref, () => ({
    open(index) {
      setCurrent(index);
      dialog.current.showModal();
    },
  }));

  const onKeyDown = (event) => {
    const moves = { ArrowLeft: current - 1, ArrowRight: current + 1, Home: 0, End: count - 1 };
    if (!Object.prototype.hasOwnProperty.call(moves, event.key)) return;
    event.preventDefault();
    move(moves[event.key]);
  };

  return (
    // eslint-disable-next-line jsx-a11y/no-noninteractive-element-interactions
    <dialog
      ref={dialog}
      className="viewer"
      aria-label="Picture viewer"
      onKeyDown={onKeyDown}
      onClick={(event) => {
        if (event.target === dialog.current) dialog.current.close();
      }}>
      {shown && <img key={shown.src} src={shown.src} alt={shown.alt} />}
      <div className="viewer__bar">
        <button type="button" className="icon-btn" aria-label="Previous picture" onClick={() => move(current - 1)}><Left /></button>
        <p aria-live="polite">{shown && `${shown.name}, ${current + 1} of ${count}`}</p>
        <button type="button" className="icon-btn" aria-label="Next picture" onClick={() => move(current + 1)}><Right /></button>
      </div>
      <button type="button" className="icon-btn viewer__close" aria-label="Close viewer" onClick={() => dialog.current.close()}><Cross /></button>
    </dialog>
  );
});

export default Viewer;
