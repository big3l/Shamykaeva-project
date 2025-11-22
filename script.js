document.getElementById('submitOrder').onclick = function () {
  let valid = true;

  const productName = document.getElementById('productName');
  const productCount = document.getElementById('productCount');
  const firstName = document.getElementById('firstName');
  const lastName = document.getElementById('lastName');
  const email = document.getElementById('email');
  const city = document.getElementById('city');
  const orderDate = document.getElementById('orderDate');
  const orderTime = document.getElementById('orderTime');

  function setError(el, message) {
    document.getElementById(el.id + 'Err').textContent = message;
    valid = false;
  }

  function clearError(el) {
    document.getElementById(el.id + 'Err').textContent = '';
  }

  if (!productName.value || productName.value.trim().length < 3) {
    setError(productName, 'Введите название продукта (мин. 3 символа)');
  } else { clearError(productName); }

  if (!productCount.value || Number(productCount.value) < 1) {
    setError(productCount, 'Введите количество (мин. 1)');
  } else { clearError(productCount); }

  if (!firstName.value || firstName.value.trim().length < 2) {
    setError(firstName, 'Введите имя (мин. 2 символа)');
  } else { clearError(firstName); }

  if (!lastName.value || lastName.value.trim().length < 2) {
    setError(lastName, 'Введите фамилию (мин. 2 символа)');
  } else { clearError(lastName); }

  const emailPattern = /^[^@\s]+@[^@\s]+\.[^@\s]+$/;
  if (!email.value || !emailPattern.test(email.value)) {
    setError(email, 'Введите корректный email');
  } else { clearError(email); }

  if (!city.value || city.value.trim().length < 2) {
    setError(city, 'Введите город');
  } else { clearError(city); }

  if (!orderDate.value) {
    setError(orderDate, 'Выберите дату заказа');
  } else { clearError(orderDate); }

  if (!orderTime.value) {
    setError(orderTime, 'Выберите время заказа');
  } else { clearError(orderTime); }

  if (!valid) {
    document.getElementById('orderResult').textContent = '';
    return;
  }

  const message =
    `Заказ принят:\n` +
    `Название продукта: ${productName.value}\n` +
    `Количество: ${productCount.value}\n` +
    `Имя: ${firstName.value}\n` +
    `Фамилия: ${lastName.value}\n` +
    `Email: ${email.value}\n` +
    `Город: ${city.value}\n` +
    `Дата получения заказа: ${orderDate.value}\n` +
    `Время получения заказа: ${orderTime.value}`;

  alert(message);
  document.getElementById('orderResult').textContent = message;
  productName.value = "";
  productCount.value = "";
  firstName.value = "";
  lastName.value = "";
  email.value = "";
  city.value = "";
  orderDate.value = "";
  orderTime.value = "";
}