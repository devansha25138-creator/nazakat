import { useState } from "react";
import ProductVisual from "./ProductVisual";

export default function ProductImage({
  product,
  src,
  alt,
  visual = "evil-eye",
  className = "",
  imageClassName = "",
  priority = false,
}) {
  const [failed, setFailed] = useState(!src);

  const handlePointerMove = (event) => {
    const rect = event.currentTarget.getBoundingClientRect();
    const x = ((event.clientX - rect.left) / rect.width - 0.5).toFixed(3);
    const y = ((event.clientY - rect.top) / rect.height - 0.5).toFixed(3);
    event.currentTarget.style.setProperty("--mx", x);
    event.currentTarget.style.setProperty("--my", y);
  };

  return (
    <div
      className={`editorial-media ${className}`}
      onPointerMove={handlePointerMove}
      onPointerLeave={(event) => {
        event.currentTarget.style.setProperty("--mx", 0);
        event.currentTarget.style.setProperty("--my", 0);
      }}
    >
      <div className="editorial-media__aura" aria-hidden="true" />
      {!failed ? (
        <img
          src={src}
          alt={alt || product?.name || "NAZAKAT baby jewellery"}
          loading={priority ? "eager" : "lazy"}
          decoding="async"
          onError={() => setFailed(true)}
          className={`editorial-media__image ${imageClassName}`}
        />
      ) : (
        <div className="editorial-media__fallback">
          <ProductVisual
            type={product?.visual || visual}
            label={alt || product?.name || "NAZAKAT baby jewellery"}
            compact
          />
        </div>
      )}
      <div className="editorial-media__shine" aria-hidden="true" />
    </div>
  );
}
