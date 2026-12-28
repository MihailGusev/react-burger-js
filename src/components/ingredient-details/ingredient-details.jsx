import styles from './ingredient-details.module.css';

const nutrients = [
  { field: 'calories', label: 'Калории, ккал' },
  { field: 'proteins', label: 'Белки, г' },
  { field: 'fat', label: 'Жиры, г' },
  { field: 'carbohydrates', label: 'Углеводы, г' },
];

function IngredientDetails({ ingredient }) {
  return (
    <div className={`${styles.details} pb-5`}>
      <img className={styles.image} src={ingredient.image_large} alt="" />
      <h3 className="text text_type_main-medium mt-4 mb-8">{ingredient.name}</h3>
      <dl className={`${styles.nutrients} text_color_inactive`}>
        {nutrients.map(({ field, label }) => (
          <div key={field}>
            <dt className="text text_type_main-default">{label}</dt>
            <dd className="text text_type_digits-default mt-2">{ingredient[field]}</dd>
          </div>
        ))}
      </dl>
    </div>
  );
}

export default IngredientDetails;
