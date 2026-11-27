// HOAN_THIEN: dựng bố cục trang và khai báo các route theo đề (Mục 4.1, 4.2, 4.3).
// Xoá đoạn return bên dưới khi bắt đầu làm bài.

import sampleProducts, { categoryNames } from "./data/sample.js";
import ProductTable from "./components/ProductTable.jsx";
import "./App.css";

export default function App() {
  const orderedProducts = [...sampleProducts].reverse();

  return (
    <div className="app-shell">
      <header className="topbar">
        <div className="topbar-inner">
          <span className="brand-name">OfficeMart Admin</span>
        </div>
      </header>

      <main className="page-container">
        <div className="page-header">
          <h1 className="page-title">Sản phẩm</h1>
          <button
            type="button"
            data-testid="add-button"
            className="btn-add"
          >
            Thêm sản phẩm
          </button>
        </div>

        <ProductTable
          products={orderedProducts}
          categoryNames={categoryNames}
        />
      </main>
    </div>
  );
}