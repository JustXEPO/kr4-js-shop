console.log('Файл main.js подключён');
console.table(products);

console.log(getProductTitles(products));
console.table(getAvailableProducts(products));
console.table(searchProducts(products, 'ок'));
console.table(filterProductsByCategory(products, 'natural snow'));
console.table(sortProductsByPrice(products, 'asc'));
console.log(findProductById(products, 3));
console.log(calculateTotalPrice(products));
console.log(countAvailableProducts(products));
console.log(calculateAveragePrice(products));
console.table(getPreparedProducts(products, 'Вагон', 'natural snow', 'asc'));

const messageElement = document.querySelector('.js-message');
const productOutputElement = document.querySelector('.product-output');

if (messageElement) {
  messageElement.textContent = 'Массив товаров и функции обработки данных подключены.';
}

if (productOutputElement) {
  productOutputElement.textContent = [
    `Всего товаров: ${products.length}`,
    `Товаров в наличии: ${countAvailableProducts(products)}`,
    `Средняя цена: ${calculateAveragePrice(products)} руб.`,
    `Результатов поиска "Вагон": ${searchProducts(products, 'Вагон').length}`
  ].join('\n');
}