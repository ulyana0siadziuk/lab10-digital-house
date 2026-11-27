import { useState } from "react";
import Link from "next/link";
import PropTypes from "prop-types";
import { Badge, Button, Card } from "react-bootstrap";
import QuantitySelector from "../QuantitySelector/QuantitySelector.jsx";
import QuickViewModal from "../QuickViewModal/QuickViewModal.jsx";
import styles from "./ProductCard.module.css";

function ProductCard({ product }) {
  const [quickViewOpen, setQuickViewOpen] = useState(false);

  const handleAddToCart = () => {
    console.log(`Добавлено в корзину: ${product.title}`);
  };

  return (
    <>
      <Card className={`h-100 shadow-sm border-0 ${styles.card}`}>
        <Link
          href={`/products/${product.id}`}
          className="text-decoration-none"
          aria-label={`Открыть страницу товара ${product.title}`}
        >
          <Card.Img
            variant="top"
            src={product.image}
            alt={`Обложка товара: ${product.title}`}
            style={{ height: 200, objectFit: "cover" }}
          />
        </Link>
        <Card.Body className="d-flex flex-column">
          <Card.Title className={`mb-3 fs-5 ${styles.title}`}>
            <Link
              href={`/products/${product.id}`}
              className={`text-decoration-none ${styles.titleLink}`}
            >
              {product.title}
            </Link>
          </Card.Title>
          <Card.Text className={`mb-3 ${styles.description}`}>
            {product.description}
          </Card.Text>
          <div className="d-flex align-items-center gap-3 mb-2">
            <span className={styles.price}>{product.price} BYN</span>
            <span className={`d-inline-flex align-items-center gap-1 ${styles.rating}`}>
              <img src="/icons/star.svg" alt="" width={16} height={16} aria-hidden="true" />
              <span aria-label={`Рейтинг ${product.rating} из 5`}>
                {product.rating}
              </span>
            </span>
          </div>
          <div className="mb-3">
            {product.inStock ? (
              <Badge bg="success">В наличии: {product.stock}</Badge>
            ) : (
              <Badge bg="secondary">Нет в наличии</Badge>
            )}
          </div>
          <div className={`d-flex flex-column gap-2 ${styles.actions}`}>
            {product.inStock ? <QuantitySelector /> : null}
            <Button
              variant="outline-primary"
              className="w-100"
              onClick={() => setQuickViewOpen(true)}
            >
              Быстрый просмотр
            </Button>
            <Button
              variant="primary"
              className="w-100 d-inline-flex align-items-center justify-content-center gap-2"
              onClick={handleAddToCart}
              disabled={!product.inStock}
            >
              <img
                src="/icons/cart.svg"
                alt=""
                width={18}
                height={18}
                aria-hidden="true"
                style={{ filter: "brightness(0) invert(1)" }}
              />
              В корзину
            </Button>
          </div>
        </Card.Body>
      </Card>

      <QuickViewModal
        product={product}
        open={quickViewOpen}
        onClose={() => setQuickViewOpen(false)}
      />
    </>
  );
}

ProductCard.propTypes = {
  product: PropTypes.shape({
    id: PropTypes.string.isRequired,
    title: PropTypes.string.isRequired,
    description: PropTypes.string.isRequired,
    image: PropTypes.string.isRequired,
    price: PropTypes.number.isRequired,
    rating: PropTypes.number.isRequired,
    inStock: PropTypes.bool.isRequired,
    stock: PropTypes.number.isRequired,
  }).isRequired,
};

export default ProductCard;
