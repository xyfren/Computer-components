document.addEventListener('DOMContentLoaded', function() {
    const headerCheckbox = document.getElementById('header');
    
    headerCheckbox.addEventListener('change', function(e) {
        // Если меню открывается (чекбокс активируется), останавливаем прокрутку
        if (this.checked) {
            e.preventDefault();
            // Дополнительно сохраняем позицию скролла
            window.scrollTo(window.scrollX, window.scrollY);
        }
    });
    
    // Также предотвращаем поведение при клике на label
    const headerLabel = document.querySelector('label[for="header"]');
    headerLabel.addEventListener('click', function(e) {
        e.preventDefault();
        // Переключаем чекбокс вручную
        headerCheckbox.checked = !headerCheckbox.checked;
    });
});



