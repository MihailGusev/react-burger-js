import { Counter, CurrencyIcon } from '@krgaa/react-developer-burger-ui-components';

import styles from './burger-ingredient.module.css';

function BurgerIngredient({ name, price, image, count, onIngredientClick }) {
  return (
    <button type="button" className={styles.card} onClick={onIngredientClick}>
      <img className={styles.image} src={image} alt="" width="240" height="120" />
      <span className={`${styles.price} text text_type_digits-default mt-1 mb-1`}>
        {price}
        <CurrencyIcon type="primary" />
      </span>
      <span className={`${styles.name} text text_type_main-default`}>{name}</span>
      {count > 0 && <Counter count={count} />}
    </button>
  );
}

export default BurgerIngredient;
