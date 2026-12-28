import { CloseIcon } from '@krgaa/react-developer-burger-ui-components';
import { useEffect } from 'react';
import { createPortal } from 'react-dom';

import ModalOverlay from '@components/modal-overlay/modal-overlay.jsx';

import styles from './modal.module.css';

const modalRoot = document.getElementById('modal-root');

function Modal({ title, children, onClose }) {
  useEffect(() => {
    function handleKeyUp(e) {
      if (e.key === 'Escape') {
        onClose();
      }
    }
    document.addEventListener('keydown', handleKeyUp);
    return () => document.removeEventListener('keydown', handleKeyUp);
  }, [onClose]);

  const content = (
    <>
      <ModalOverlay onClose={onClose} />
      <div className={`${styles.modal} custom-scroll`} role="dialog" aria-label={title}>
        <div className={styles.header}>
          <h2 className="text text_type_main-large">{title}</h2>
          <button
            type="button"
            className={styles.close}
            aria-label="Закрыть"
            onClick={onClose}
          >
            <CloseIcon type="primary" />
          </button>
        </div>
        {children}
      </div>
    </>
  );
  return createPortal(content, modalRoot);
}

export default Modal;
