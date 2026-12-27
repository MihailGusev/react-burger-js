import { ConstructorElement } from '@krgaa/react-developer-burger-ui-components';

import { bun as bunCategory } from '../../utils/categories.js';

import styles from './burger-constructor.module.css';

export const BurgerConstructor = ({ ingredients }) => {
  const bun = ingredients.find((i) => i.type === bunCategory.type);
  const fillings = ingredients.filter((i) => i.type !== bunCategory.type);

  return (
    <section className={styles.burger_constructor}>
      <ConstructorElement
        type="top"
        isLocked
        text={bun.name}
        price={bun.price}
        thumbnail={bun.image}
      />
      {fillings.map((ingredient) => (
        <ConstructorElement
          key={ingredient._id}
          text={ingredient.name}
          price={ingredient.price}
          thumbnail={ingredient.image}
        />
      ))}
      <ConstructorElement
        type="bottom"
        isLocked
        text={bun.name}
        price={bun.price}
        thumbnail={bun.image}
      />
    </section>
  );
};
