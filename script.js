document.addEventListener('DOMContentLoaded', () => {
  const menuButton = document.querySelector('.menu-toggle');
  const navigation = document.querySelector('.main-nav');

  // เปิด/ปิดเมนูบนมือถือ
  menuButton.addEventListener('click', () => {
    const isOpen = menuButton.getAttribute('aria-expanded') === 'true';
    menuButton.setAttribute('aria-expanded', String(!isOpen));
    navigation.classList.toggle('is-open', !isOpen);
  });

  // แตะเมนูแล้วปิดเมนูมือถือ
  navigation.querySelectorAll('a').forEach((link) => {
    link.addEventListener('click', () => {
      navigation.classList.remove('is-open');
      menuButton.setAttribute('aria-expanded', 'false');
    });
  });

  // ปุ่มสนใจสินค้า: แสดงข้อความยืนยันบนหน้าเว็บ (ตัวอย่างตะกร้าสินค้า)
  const cartMessage = document.querySelector('.cart-message');
  document.querySelectorAll('.add-to-cart').forEach((button) => {
    button.addEventListener('click', () => {
      const product = button.dataset.product;
      const price = Number(button.dataset.price).toLocaleString('th-TH');
      cartMessage.textContent = `เพิ่ม “${product}” ราคา ฿${price} ในรายการที่สนใจแล้ว`;
    });
  });

  // ปีปัจจุบันในส่วนท้ายเว็บไซต์
  document.querySelector('#year').textContent = new Date().getFullYear();
});
