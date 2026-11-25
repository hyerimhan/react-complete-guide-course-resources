import { useEffect, useRef } from "react";
import { createPortal } from "react-dom";

// 모달 컴포넌트에 onClose를 설정하는 이유는, close버튼을 직접 클릭하지 않고 ESC를 눌렀을때 dialog가 닫히게되는데 UserProgressContext의 progress상태가 초기화 되지 않고 남아있기 때문에 모달창이 닫히지 않기때문에 따로 설정한다.
export default function Modal({ children, open, className = "", onClose }) {
  const dialog = useRef();

  useEffect(() => {
    const modal = dialog.current;

    if (open) {
      modal.showModal();
    }

    return () => modal.close();
  }, [open]);

  return createPortal(
    <dialog
      ref={dialog}
      className={`modal ${className}`}
      onClose={onClose}
    >
      {children}
    </dialog>,
    document.getElementById("modal"),
  );
}
