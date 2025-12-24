const cartKey = 'guitar-cart';

export function saveCartToStorage(cart) {
  try {
    const stringData = JSON.stringify(cart);
    localStorage.setItem(cartKey, stringData);
  } catch (error) {
    console.error("Ошибка при сохранении корзины:", error);
  }
}

export function loadCartFromStorage() {
  try {
    const saved = localStorage.getItem(cartKey);
    if (saved) {
      return JSON.parse(saved);
    } else {
      return [];
    }
  } catch (error) {
    console.error("Ошибка при загрузке корзины:", error);
    return [];
  }
}