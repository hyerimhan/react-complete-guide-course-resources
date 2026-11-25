import { useActionState, useContext } from "react";

import useHttp from "../hooks/useHttp";
import CartContext from "../store/CartContext";
import UserProgressContext from "../store/UserProgressContext";
import { currencyFormatter } from "../util/formatting";
import Error from "./Error";
import Button from "./UI/Button";
import Input from "./UI/Input";
import Modal from "./UI/Modal";

const requestConfig = {
  method: "POST",
  headers: {
    "Content-Type": "application/json",
  },
};

export default function Checkout() {
  const { items, clearCart } = useContext(CartContext);
  const { progress, hideCheckout } = useContext(UserProgressContext);

  const {
    data,
    // isLoading: isSending,
    error,
    sendRequest,
    clearData,
  } = useHttp("http://localhost:3000/orders", requestConfig);

  const cartTotal = items.reduce(
    (totalPrice, item) => totalPrice + item.quantity * item.price,
    0,
  );

  function handlefinish() {
    hideCheckout();
    clearCart();
    clearData();
  }

  // async function handleSubmit(event) {
  //   event.preventDefault();

  //   const fd = new FormData(event.target);
  //   const customerData = Object.fromEntries(fd.entries());

  //   sendRequest(
  //     JSON.stringify({
  //       order: {
  //         items,
  //         customer: customerData,
  //       },
  //     }),
  //   );
  // }

  // form action은 리액트 19 이후부터 사용 가능
  async function checkoutAction(prevState, fd) {
    const customerData = Object.fromEntries(fd.entries());

    await sendRequest(
      JSON.stringify({
        order: {
          items,
          customer: customerData,
        },
      }),
    );
  }

  const [formState, formAction, isSending] = useActionState(
    checkoutAction,
    null,
  );

  let actions = (
    // form안에 button은 type을 지정하지 않으면 submit 하기때문에 type="button"을 지정한다.
    <>
      <Button
        type="button"
        textOnly
        onClick={hideCheckout}
      >
        Close
      </Button>
      <Button>Submit Order</Button>
    </>
  );

  if (isSending) {
    actions = <span>Sending order data...</span>;
  }

  if (data && !error) {
    return (
      <Modal
        open={progress === "checkout"}
        onClose={handlefinish}
      >
        <h2>Success!</h2>
        <p>Your order was submitted successfully.</p>
        <p>
          We will get back to you with more details via email within the next
          few minutes.
        </p>
        <p className="modal-actions">
          <Button onClick={handlefinish}>Okay</Button>
        </p>
      </Modal>
    );
  }

  return (
    <Modal
      open={progress === "checkout"}
      onClose={hideCheckout}
    >
      {/* <form onSubmit={handleSubmit}> */}
      <form action={formAction}>
        <h2>Checkout</h2>
        <p>Total Amount: {currencyFormatter.format(cartTotal)}</p>

        <Input
          label="Full Name"
          type="text"
          id="name"
        />
        <Input
          label="E-Mail Address"
          type="email"
          id="email"
        />
        <Input
          label="Street"
          type="text"
          id="street"
        />
        <div className="control-row">
          <Input
            label="Postal Code"
            type="text"
            id="postal-code"
          />
          <Input
            label="City"
            type="text"
            id="city"
          />
        </div>

        {error && (
          <Error
            title="Failed to submit order"
            message={error}
          />
        )}

        <p className="modal-actions">{actions}</p>
      </form>
    </Modal>
  );
}
