import {
  ConstructorElement,
  DragIcon,
} from '@krgaa/react-developer-burger-ui-components';

import OrderSummary from '@components/order-summary/order-summary.jsx';
import { bun as bunCategory } from '@utils/categories.js';

import styles from './burger-constructor.module.css';

export const BurgerConstructor = ({ ingredients }) => {
  const bun = ingredients.find((i) => i.type === bunCategory.type);
  const fillings = ingredients.filter((i) => i.type !== bunCategory.type);
  const total =
    bun.price * 2 + fillings.reduce((acc, current) => acc + current.price, 0);

  return (
    <section className={styles.burger_constructor}>
      <ConstructorElement
        type="top"
        isLocked
        text={bun.name}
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
        text={bun.name}
        price={bun.price}
        thumbnail={bun.image_mobile}
      />
      <OrderSummary total={total} />
    </section>
  );
};
