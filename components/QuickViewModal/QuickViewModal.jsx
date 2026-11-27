import { useEffect, useId, useRef } from "react";
import PropTypes from "prop-types";
import { Badge, Button } from "react-bootstrap";
import styles from "./QuickViewModal.module.css";

const FOCUSABLE =
  'a[href], button:not([disabled]), textarea, input, select, [tabindex]:not([tabindex="-1"])';

function QuickViewModal({ product, open, onClose }) {
  const dialogRef = useRef(null);
  const closeBtnRef = useRef(null);
  const previouslyFocused = useRef(null);
  const onCloseRef = useRef(onClose);
  const titleId = useId();
  const descId = useId();

  useEffect(() => {
    onCloseRef.current = onClose;
  });

  useEffect(() => {
    if (!open) return undefined;

    previouslyFocused.current = document.activeElement;
    const frame = requestAnimationFrame(() => {
      closeBtnRef.current?.focus();
    });

    const onKeyDown = (event) => {
      if (event.key === "Escape") {
        event.preventDefault();
        onCloseRef.current();
        return;
      }

      if (event.key !== "Tab" || !dialogRef.current) return;

      const focusable = [
        ...dialogRef.current.querySelectorAll(FOCUSABLE),
      ].filter(
        (el) => !el.hasAttribute("disabled") && el.getAttribute("aria-hidden") !== "true",
      );

      if (focusable.length === 0) {
        event.preventDefault();
        return;
      }

      const first = focusable[0];
      const last = focusable[focusable.length - 1];

      if (event.shiftKey && document.activeElement === first) {
        event.preventDefault();
        last.focus();
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault();
        first.focus();
      }
    };

    document.addEventListener("keydown", onKeyDown);
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    return () => {
      cancelAnimationFrame(frame);
      document.removeEventListener("keydown", onKeyDown);
      document.body.style.overflow = prevOverflow;
      if (
        previouslyFocused.current &&
        typeof previouslyFocused.current.focus === "function"
      ) {
        previouslyFocused.current.focus();
      }
    };
  }, [open]);

  if (!open || !product) return null;

  return (
    <div
      className={styles.backdrop}
      onClick={onClose}
      role="presentation"
    >
      <div
        ref={dialogRef}
        className={styles.dialog}
        role="dialog"
        aria-modal="true"
        aria-labelledby={titleId}
        aria-describedby={descId}
        onClick={(event) => event.stopPropagation()}
      >
        <div className={styles.header}>
          <h2 id={titleId} className={styles.title}>
            Быстрый просмотр
          </h2>
          <button
            ref={closeBtnRef}
            type="button"
            className={styles.closeBtn}
            aria-label="Закрыть окно быстрого просмотра"
            onClick={onClose}
          >
            ×
          </button>
        </div>

        <div className={styles.body}>
          <img
            src={product.image}
            alt={`Обложка: ${product.title}`}
            className={styles.image}
            width={320}
            height={200}
          />
          <h3 className={styles.productTitle}>{product.title}</h3>
          <p id={descId} className={styles.description}>
            {product.description}
          </p>
          <p className={styles.price}>{product.price} BYN</p>
          {product.inStock ? (
            <Badge bg="success">В наличии: {product.stock}</Badge>
          ) : (
            <Badge bg="secondary">Нет в наличии</Badge>
          )}
        </div>

        <div className={styles.footer}>
          <Button variant="outline-secondary" onClick={onClose}>
            Закрыть
          </Button>
          <Button
            variant="primary"
            disabled={!product.inStock}
            onClick={onClose}
          >
            В корзину
          </Button>
        </div>
      </div>
    </div>
  );
}

QuickViewModal.propTypes = {
  product: PropTypes.shape({
    id: PropTypes.string.isRequired,
    title: PropTypes.string.isRequired,
    description: PropTypes.string.isRequired,
    image: PropTypes.string.isRequired,
    price: PropTypes.number.isRequired,
    inStock: PropTypes.bool.isRequired,
    stock: PropTypes.number.isRequired,
  }),
  open: PropTypes.bool.isRequired,
  onClose: PropTypes.func.isRequired,
};

export default QuickViewModal;
