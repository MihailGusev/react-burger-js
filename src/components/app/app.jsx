import { Preloader } from '@krgaa/react-developer-burger-ui-components';
import { useEffect, useState } from 'react';

import { AppHeader } from '@components/app-header/app-header';
import { BurgerConstructor } from '@components/burger-constructor/burger-constructor';
import { BurgerIngredients } from '@components/burger-ingredients/burger-ingredients';
import getIngredients from '@utils/api.js';
import { bun as bunCategory } from '@utils/categories.js';

import styles from './app.module.css';

export const App = () => {
  const [ingredients, setIngredients] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState(null);

  const bun = ingredients.find((i) => i.type === bunCategory.type);
  const fillings = ingredients.filter((i) => i.type !== bunCategory.type);

  useEffect(() => {
    const controller = new AbortController();
    getIngredients(controller.signal)
      .then(setIngredients)
      .catch(() => {
        if (!controller.signal.aborted) {
          setError('Не удалось загрузить ингредиенты. Попробуйте обновить страницу');
        }
      })
      .finally(() => {
        if (!controller.signal.aborted) {
          setIsLoading(false);
        }
      });
    return () => controller.abort();
  }, []);

  let content;
  if (isLoading) {
    content = <Preloader />;
  } else if (error) {
    content = <p>{error}</p>;
  } else if (!bun) {
    content = <p>Нет булок. Бургер собрать невозможно</p>;
  } else {
    content = (
      <>
        <h1 className={`${styles.title} text text_type_main-large mt-10 mb-5 pl-5`}>
          Соберите бургер
        </h1>
        <main className={`${styles.main} pl-5 pr-5`}>
          <BurgerIngredients
            ingredients={ingredients}
            selection={[bun, ...fillings, bun]}
          />
          <BurgerConstructor bun={bun} fillings={fillings} />
        </main>
      </>
    );
  }

  return (
    <div className={styles.app}>
      <AppHeader />
      {content}
    </div>
  );
};
