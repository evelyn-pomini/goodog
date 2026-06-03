function agendar_banho() {
  Swal.fire("Banho e Tosa agendado", "", "success");
}

function agendar_vet() {
  Swal.fire("Consulta agendada", "", "success");
}

function abre_fecha_menu() {
  var menu = document.getElementsByClassName('menu_mobile')[0];
  if (menu.classList.contains('show')) {
    menu.classList.remove('show');
  } else {
    menu.classList.add('show')
  }
}