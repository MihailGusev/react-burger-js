import { Tab } from '@krgaa/react-developer-burger-ui-components';
import { useState } from 'react';

import IngredientCategory from '@components/ingredient-category/ingredient-category.jsx';
import { categories } from '@utils/categories.js';

import styles from './burger-ingredients.module.css';

export const BurgerIngredients = ({ ingredients }) => {
  const groups = ingredients.reduce((acc, current) => {
    acc[current.type] ??= [];
    acc[current.type].push(current);
    return acc;
  }, {});

  const [activeCategory, setActiveCategory] = useState(categories[0].type);

  function handleActiveCategory(category) {
    setActiveCategory(category);
  }

  return (
    <section className={styles.burger_ingredients}>
      <nav>
        <ul className={styles.menu}>
          {categories.map((category) => (
            <li key={category.id}>
              <Tab
                value={category.type}
                active={category.type === activeCategory}
                onClick={() => {
                  handleActiveCategory(category.type);
                }}
              >
                {category.name}
              </Tab>
            </li>
          ))}
        </ul>
      </nav>
      {categories.map((category) => (
        <IngredientCategory
          key={category.type}
          name={category.name}
          items={groups[category.type] || []}
        />
      ))}
    </section>
  );
};
