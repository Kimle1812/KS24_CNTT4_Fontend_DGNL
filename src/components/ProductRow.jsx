function formatPrice(value) {
  const num = Number(value ?? 0);
  return `${num.toLocaleString("vi-VN")} ₫`;
}

function getStatusLabel(status) {
  if (status === "active" || status === "Đang bán") return "Đang bán";
  if (status === "inactive" || status === "Ngừng bán") return "Ngừng bán";
  return status || "Đang bán";
}

export default function ProductRow({
  product,
  categoryNames = {},
  onEdit,
  onDelete,
}) {
  if (!product) return null;

  const categoryLabel =
    categoryNames[product.category] ??
    categoryNames[product.categoryId] ??
    product.categoryName ??
    product.category ??
    "Chưa phân loại";

  const statusLabel = getStatusLabel(product.status);
  const isActive = statusLabel === "Đang bán";
  const isOutOfStock = Number(product.stock) === 0;

  return (
    <tr data-testid="product-row" className="product-row">
      <td data-label="Tên" className="col-name">
        {product.name}
      </td>
      <td data-label="SKU" className="col-sku">
        {product.sku}
      </td>
      <td data-label="Danh mục" className="col-category">
        {categoryLabel}
      </td>
      <td data-label="Giá" className="col-price">
        {formatPrice(product.price)}
      </td>
      <td data-label="Tồn kho" className="col-stock">
        {isOutOfStock ? (
          <span className="out-of-stock">Hết hàng</span>
        ) : (
          product.stock
        )}
      </td>
      <td data-label="Trạng thái" className="col-status">
        <span
          data-testid="product-status"
          className={`status-badge ${isActive ? "is-active" : "is-inactive"}`}
        >
          {statusLabel}
        </span>
      </td>
      <td data-label="Thao tác" className="col-actions">
        <div className="action-buttons">
          <button
            type="button"
            data-testid="edit-button"
            className="btn-edit"
            onClick={() => onEdit && onEdit(product)}
          >
            Sửa
          </button>
          <button
            type="button"
            data-testid="delete-button"
            className="btn-delete"
            onClick={() => onDelete && onDelete(product)}
          >
            Xoá
          </button>
        </div>
      </td>
    </tr>
  );
}