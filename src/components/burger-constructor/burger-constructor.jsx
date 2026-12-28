import {
  ConstructorElement,
  DragIcon,
} from '@krgaa/react-developer-burger-ui-components';

import OrderSummary from '@components/order-summary/order-summary.jsx';

import styles from './burger-constructor.module.css';

export const BurgerConstructor = ({ bun, fillings, onOrder }) => {
  const total =
    bun.price * 2 + fillings.reduce((acc, current) => acc + current.price, 0);

  return (
    <section className={styles.burger_constructor}>
      <ConstructorElement
        type="top"
        isLocked
        text={`${bun.name} (верх)`}
        price={bun.price}
        thumbnail={bun.image_mobile}
      />
      <ul className={`${styles.fillings} custom-scroll`}>
        {fillings.map((ingredient) => (
          <li key={ingredient._id} className={styles.filling}>
            <DragIcon type="primary" />
            <ConstructorElement
              text={ingredient.name}
              price={ingredient.price}
              thumbnail={ingredient.image_mobile}
            />
          </li>
        ))}
      </ul>
      <ConstructorElement
        type="bottom"
        isLocked
        text={`${bun.name} (низ)`}
        price={bun.price}
        thumbnail={bun.image_mobile}
      />
      <OrderSummary total={total} onOrder={onOrder} />
    </section>
  );
};
