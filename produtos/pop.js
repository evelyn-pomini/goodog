function adiciona_produto() {
  Swal.fire("Produto adicionado ao carrinho", "", "success");
}

function abre_fecha_menu() {
  var menu = document.getElementsByClassName('menu_mobile')[0];
  if (menu.classList.contains('show')) {
    menu.classList.remove('show');
  } else {
    menu.classList.add('show')
  }
}