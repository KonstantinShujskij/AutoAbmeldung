// Устойчивость к Google Translate (и другим браузерным переводчикам).
//
// Переводчик заменяет текстовые узлы страницы на свои <font>-обёртки. React об этом
// не знает и при следующем ререндере пытается removeChild/insertBefore над узлом,
// которого уже нет на прежнем месте → DOM бросает NotFoundError, React ловит его как
// фатальную ошибку и размонтирует всё приложение (пустой белый экран).
//
// Повторяемо у нас: ввод полного кода (напр. 7 знаков) делает код «complete», React
// вставляет галочку рядом с переведённым текстом «7 Zeichen» — и падает.
//
// Чиним на уровне DOM: если узел уже не там, где его ждут (его увёл переводчик),
// не бросаем исключение, а тихо возвращаем узел. React переживает рассинхрон и
// перерисует поддерево в следующий раз. Перевод при этом продолжает работать.
// См. facebook/react#11538.
if (typeof Node === 'function' && Node.prototype) {
  const removeChild = Node.prototype.removeChild;
  Node.prototype.removeChild = function (child) {
    if (child.parentNode !== this) return child;
    return removeChild.apply(this, arguments);
  };

  const insertBefore = Node.prototype.insertBefore;
  Node.prototype.insertBefore = function (newNode, referenceNode) {
    if (referenceNode && referenceNode.parentNode !== this) return newNode;
    return insertBefore.apply(this, arguments);
  };
}
