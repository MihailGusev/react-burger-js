import IngredientDetails from '@components/ingredient-details/ingredient-details.jsx';
import Modal from '@components/modal/modal.jsx';
import OrderDetails from '@components/order-details/order-details.jsx';

const testOrderNumber = '034536';

function AppModal({ modalState, onClose }) {
  switch (modalState?.type) {
    case 'ingredient':
      return (
        <Modal title="Детали ингредиента" onClose={onClose}>
          <IngredientDetails ingredient={modalState.data} />
        </Modal>
      );
    case 'order':
      return (
        <Modal title="Детали заказа" hideTitle onClose={onClose}>
          <OrderDetails orderNumber={testOrderNumber} />
        </Modal>
      );
    default:
      return null;
  }
}

export default AppModal;
