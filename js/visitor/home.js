/* Trang chủ dùng chung. Khách xem cơ thể người ngay trong khung giới thiệu. */
window.RoleHome = (function () {
  function home() { return window.Views.home(); }
  function mount() {
    if (!window.Store.currentUser()) window.Body3D.mount();
  }
  return { home, mount };
})();
