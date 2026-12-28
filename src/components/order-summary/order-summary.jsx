import { CurrencyIcon, Button } from '@krgaa/react-developer-burger-ui-components';

import styles from './order-summary.module.css';

function OrderSummary({ total, onOrder }) {
  return (
    <div className={`${styles.summary} pr-4`}>
      <span className={`${styles.total} text text_type_digits-medium`}>
        {total}
        <CurrencyIcon type="primary" />
      </span>
      <Button htmlType="button" size="large" onClick={onOrder}>
        Оформить заказ
      </Button>
    </div>
  );
}

export default OrderSummary;
