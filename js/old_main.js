// Элементы модального окна (есть только на главной).
const orderDialog = document.getElementById('order-dialog');
const orderButtons = document.querySelectorAll('.product-card__button[data-product]');
const closeDialogButton = document.getElementById('close-order-dialog');
const selectedProductInput = document.getElementById('selected-product');
const orderForm = document.getElementById('order-form');
const successMessage = document.getElementById('success-message');

// Кнопка «Заказать»: запоминаем товар и открываем окно.
orderButtons.forEach((button) => {
  button.addEventListener('click', () => {
    selectedProductInput.value = button.dataset.product;
    orderDialog.showModal();
  });
});

// Знак ?. пропускает действие, если элемента нет на странице.
closeDialogButton?.addEventListener('click', () => {
  orderDialog.close();
});

// Отправка формы в модальном окне (backend пока нет).
orderForm?.addEventListener('submit', (event) => {
  event.preventDefault();

  const formElements = Array.from(orderForm.elements);

  // Подсвечиваем только поля с ошибками.
  formElements.forEach((element) => {
    if (element.willValidate) {
      element.removeAttribute('aria-invalid');
      if (!element.checkValidity()) {
        element.setAttribute('aria-invalid', 'true');
      }
    }
  });

  if (!orderForm.checkValidity()) {
    orderForm.reportValidity();
    return;
  }

  successMessage.hidden = false;
  orderForm.reset();
  orderDialog.close();
});

// Отправка формы на странице order.html.
const orderPageForm = document.getElementById('order-page-form');

orderPageForm?.addEventListener('submit', (event) => {
  event.preventDefault();
  successMessage.hidden = false;
  orderPageForm.reset();
});

// Открываем окно, если в адресе есть #order-dialog.
window.addEventListener('DOMContentLoaded', () => {
  if (window.location.hash === '#order-dialog') {
    orderDialog?.showModal();
  }
});
