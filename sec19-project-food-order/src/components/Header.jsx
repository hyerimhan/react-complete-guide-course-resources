import { useContext } from "react";
import logoImg from "../assets/logo.jpg";
import CartContext from "../store/CartContext";
import UserProgressContext from "../store/UserProgressContext";
import Button from "./UI/Button";

export default function Header() {
  const { items } = useContext(CartContext);
  const { showCart } = useContext(UserProgressContext);

  const totalCartItems = items.reduce((totalNumberOfItems, item) => {
    return totalNumberOfItems + item.quantity;
  }, 0);

  function handleShowCart() {
    showCart("cart");
  }

  return (
    <header id="main-header">
      <div id="title">
        <img
          src={logoImg}
          alt="logo"
        />
        <h1>React Food</h1>
      </div>
      <nav>
        <Button
          textOnly
          onClick={handleShowCart}
        >
          Cart ({totalCartItems})
        </Button>
      </nav>
    </header>
  );
}
