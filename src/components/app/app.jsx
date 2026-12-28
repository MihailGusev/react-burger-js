import { Preloader } from '@krgaa/react-developer-burger-ui-components';
import { useCallback, useEffect, useMemo, useState } from 'react';

import { AppHeader } from '@components/app-header/app-header';
import AppModal from '@components/app-modal/app-modal.jsx';
import { BurgerConstructor } from '@components/burger-constructor/burger-constructor';
import { BurgerIngredients } from '@components/burger-ingredients/burger-ingredients';
import getIngredients from '@utils/api.js';
import { bun as bunCategory } from '@utils/categories.js';

import styles from './app.module.css';

export const App = () => {
  const [ingredients, setIngredients] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState(null);
  const [modalState, setModalState] = useState(null);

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

  const handleCloseModal = useCallback(() => {
    setModalState(null);
  }, []);

  function handleIngredientClick(ingredient) {
    setModalState({ type: 'ingredient', data: ingredient });
  }
  function handleOrder() {
    setModalState({ type: 'order' });
  }

  const { bun, fillings, selection } = useMemo(() => {
    const bun = ingredients.find((i) => i.type === bunCategory.type);
    const fillings = ingredients.filter((i) => i.type !== bunCategory.type);
    const selection = bun ? [bun, ...fillings, bun] : [];
    return { bun, fillings, selection };
  }, [ingredients]);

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
            onIngredientClick={handleIngredientClick}
            selection={selection}
          />
          <BurgerConstructor bun={bun} fillings={fillings} onOrder={handleOrder} />
        </main>
      </>
    );
  }

  return (
    <div className={styles.app}>
      <AppHeader />
      {content}
      <AppModal modalState={modalState} onClose={handleCloseModal} />
    </div>
  );
};
