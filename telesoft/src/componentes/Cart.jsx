import { useMemo } from "react";

function Cart({ cart, setCart, onCheckout }) {

  const increase = (id) => {
  setCart(cart.map(i => {
    if (i.id === id) {

      if (i.quantity >= i.stock) {
        alert("Stock máximo alcanzado");
        return i;
      }

      return { ...i, quantity: i.quantity + 1 };
    }
    return i;
  }));
};

  const decrease = (id) => {
    setCart(cart
      .map(i =>
        i.id === id ? { ...i, quantity: i.quantity - 1 } : i
      )
      .filter(i => i.quantity > 0)
    );
  };

  const remove = (id) => {
    setCart(cart.filter(i => i.id !== id));
  };

  const total = useMemo(() => {
    return cart.reduce(
      (acc, i) => acc + i.unit_price * i.quantity,
      0
    );
  }, [cart]);

return (
  <div className="card border-0 shadow">

    <div className="card-body">

      <h5 className="fw-bold mb-3">
        Carrito ({cart.length})
      </h5>

      {cart.length === 0 && (
        <p className="text-muted">Tu carrito está vacío</p>
      )}

      {cart.map(item => (
        <div key={item.id} className="mb-3 pb-2 border-bottom">

          <div className="d-flex justify-content-between">
            <strong>{item.name}</strong>
            <span>
              ${(item.unit_price * item.quantity).toLocaleString()}
            </span>
          </div>

          <div className="d-flex justify-content-between align-items-center mt-1">

            <div className="btn-group btn-group-sm">
              <button
                className="btn btn-outline-secondary"
                onClick={() => decrease(item.id)}
              >-</button>

              <button className="btn btn-light">
                {item.quantity}
              </button>

              <button
                className="btn btn-outline-secondary"
                onClick={() => increase(item.id)}
              >+</button>
            </div>

            <button
              className="btn btn-sm btn-danger"
              onClick={() => remove(item.id)}
            >
              ✕
            </button>

          </div>

        </div>
      ))}

      {/* TOTAL */}
      <div className="mt-4">

        <h5 className="d-flex justify-content-between">
          <span>Total</span>
          <span className="text-primary">
            ${total.toLocaleString()}
          </span>
        </h5>

        <button
          className="btn btn-success w-100 mt-3"
          disabled={!cart.length}
          onClick={onCheckout}
        >
          Finalizar compra
        </button>

      </div>

    </div>
  </div>
);
}

export default Cart;