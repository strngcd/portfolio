import { useEffect, useId, useRef, useState } from 'react';
import { site } from '../config/site';
import { Close } from './Icons';
import Screenshot from './Screenshot';
import styles from './Gallery.module.css';

// Screenshots with captions. Each one opens full size in a native <dialog>,
// which traps focus, closes on Escape, and makes the page behind it inert.
// Entries without a `src` are slots for screenshots still to be added.
export default function Gallery({ images }) {
  const titleId = useId();
  const dialogRef = useRef(null);
  const triggerRef = useRef(null);
  const [active, setActive] = useState(null);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (active && dialog && !dialog.open) dialog.showModal();
  }, [active]);

  const open = (image, event) => {
    triggerRef.current = event.currentTarget;
    setActive(image);
  };

  const close = () => dialogRef.current?.close();

  // Fires for the close button, Escape, and a click on the backdrop alike.
  const handleClose = () => {
    setActive(null);
    triggerRef.current?.focus();
  };

  const shots = images.filter((image) => image.src);
  const slots = site.showPlaceholders ? images.filter((image) => !image.src) : [];

  return (
    <>
      <div className={styles.gallery}>
        {shots.map((image) => (
          <figure key={image.src} className={styles.figure}>
            <button type="button" className={styles.trigger} onClick={(event) => open(image, event)}>
              <Screenshot image={image} />
              <span className="visually-hidden">View full size</span>
            </button>
            {image.caption && <figcaption className={styles.caption}>{image.caption}</figcaption>}
          </figure>
        ))}
      </div>

      {slots.length > 0 && (
        <ul className={styles.slots} aria-label="Screenshots to be added">
          {slots.map((slot) => (
            <li key={slot.label} className={styles.slot}>
              [Screenshot: {slot.label} — to be added]
            </li>
          ))}
        </ul>
      )}

      <dialog
        ref={dialogRef}
        className={styles.dialog}
        aria-labelledby={titleId}
        onClose={handleClose}
        onClick={(event) => event.target === dialogRef.current && close()}
      >
        {active && (
          <figure className={styles.viewer}>
            <div className={styles.viewerBar}>
              <figcaption id={titleId} className={styles.viewerCaption}>
                {active.caption || active.alt}
              </figcaption>
              <button type="button" className={styles.close} onClick={close} autoFocus>
                <Close size={20} />
                <span className="visually-hidden">Close full-size view</span>
              </button>
            </div>
            <img
              src={active.src}
              width={active.width}
              height={active.height}
              alt={active.alt}
              className={styles.full}
            />
          </figure>
        )}
      </dialog>
    </>
  );
}
