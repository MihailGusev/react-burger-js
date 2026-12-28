import BurgerIngredient from '@components/burger-ingredient/burger-ingredient.jsx';

import styles from './ingredient-category.module.css';

function IngredientCategory({ name, items, ref, counts, onIngredientClick }) {
  return (
    <section ref={ref}>
      <h2 className="text text_type_main-medium mt-10 mb-6">{name}</h2>
      <ul className={styles.list}>
        {items.map((item) => (
          <li key={item._id}>
            <BurgerIngredient
              name={item.name}
              image={item.image}
              price={item.price}
              onIngredientClick={() => onIngredientClick(item)}
              count={counts[item._id] ?? 0}
            />
          </li>
        ))}
      </ul>
    </section>
  );
}

export default IngredientCategory;
