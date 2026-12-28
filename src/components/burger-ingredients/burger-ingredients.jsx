import { Tab } from '@krgaa/react-developer-burger-ui-components';
import { useState, useRef, useMemo } from 'react';

import IngredientCategory from '@components/ingredient-category/ingredient-category.jsx';
import { categories } from '@utils/categories.js';

import styles from './burger-ingredients.module.css';

export const BurgerIngredients = ({ ingredients, selection, onIngredientClick }) => {
  const groups = useMemo(() => {
    return ingredients.reduce((acc, current) => {
      acc[current.type] ??= [];
      acc[current.type].push(current);
      return acc;
    }, {});
  }, [ingredients]);

  const counts = useMemo(
    () =>
      selection.reduce((acc, current) => {
        acc[current._id] ??= 0;
        acc[current._id] += 1;
        return acc;
      }, {}),
    [selection]
  );

  const [activeCategory, setActiveCategory] = useState(categories[0].type);
  const categoryRefs = useRef({});

  function handleActiveCategory(categoryType) {
    setActiveCategory(categoryType);
    categoryRefs.current[categoryType]?.scrollIntoView({ behavior: 'smooth' });
  }

  return (
    <section className={styles.burger_ingredients}>
      <nav>
        <ul className={styles.menu}>
          {categories.map((category) => (
            <li key={category.type}>
              <Tab
                value={category.type}
                active={category.type === activeCategory}
                onClick={handleActiveCategory}
              >
                {category.name}
              </Tab>
            </li>
          ))}
        </ul>
      </nav>
      <div className={`${styles.categories} custom-scroll`}>
        {categories.map((category) => (
          <IngredientCategory
            ref={(node) => {
              categoryRefs.current[category.type] = node;
            }}
            key={category.type}
            name={category.name}
            items={groups[category.type] || []}
            counts={counts}
            onIngredientClick={onIngredientClick}
          />
        ))}
      </div>
    </section>
  );
};
