(() => {
  let coins = 0;

  $('#coin').onclick = (e) => {
    coins += 100;
    $('#cn').textContent = 'Koin diterima : ' + coins +
      (coins >= 500 ? '. Sebuah konstelasi mulai memperhatikanmu.' : '');

    const r = e.currentTarget.getBoundingClientRect();
    const pop = document.createElement('span');
    pop.className = 'pop';
    pop.textContent = '+100';
    pop.style.left = r.left + r.width / 2 - 20 + 'px';
    pop.style.top = r.top + 'px';
    document.body.append(pop);
    pop.onanimationend = () => pop.remove();
  };
})();
