// Данные компонентов с ценами в рублях
const componentsData = {
    cpu: [
        { id: 1, name: "Intel Core i5-12400F", price: 15000, socket: "LGA1700", tdp: 65 },
        { id: 2, name: "AMD Ryzen 5 5600X", price: 18000, socket: "AM4", tdp: 65 },
        { id: 3, name: "Intel Core i7-13700K", price: 35000, socket: "LGA1700", tdp: 125 }
    ],
    gpu: [
        { id: 1, name: "NVIDIA GeForce RTX 3060", price: 35000, length: 242, tdp: 170 },
        { id: 2, name: "AMD Radeon RX 6700 XT", price: 40000, length: 267, tdp: 230 },
        { id: 3, name: "NVIDIA GeForce RTX 4070", price: 70000, length: 336, tdp: 200 }
    ],
    mb: [
        { id: 1, name: "ASUS PRIME B660-PLUS", price: 12000, socket: "LGA1700", ramType: "DDR4", formFactor: "ATX", hasM2: true },
        { id: 2, name: "Gigabyte B550 AORUS ELITE", price: 15000, socket: "AM4", ramType: "DDR4", formFactor: "ATX", hasM2: true },
        { id: 3, name: "MSI Z790-A WIFI", price: 25000, socket: "LGA1700", ramType: "DDR5", formFactor: "ATX", hasM2: true }
    ],
    ram: [
        { id: 1, name: "Kingston FURY 16GB DDR4", price: 4000, type: "DDR4", speed: 3200 },
        { id: 2, name: "Corsair Vengeance 32GB DDR5", price: 8000, type: "DDR5", speed: 5600 },
        { id: 3, name: "Team Group 16GB DDR4", price: 3500, type: "DDR4", speed: 3000 }
    ],
    storage: [
        { id: 1, name: "Samsung 970 EVO Plus 1TB", price: 6000, type: "NVMe" },
        { id: 2, name: "WD Blue SN570 1TB", price: 5000, type: "NVMe" },
        { id: 3, name: "Seagate BarraCuda 2TB", price: 4500, type: "HDD" }
    ],
    psu: [
        { id: 1, name: "Be Quiet! System Power 650W", price: 6000, wattage: 650 },
        { id: 2, name: "Corsair RM750e 750W", price: 9000, wattage: 750 },
        { id: 3, name: "Seasonic FOCUS GX-850", price: 12000, wattage: 850 }
    ],
    case: [
        { id: 1, name: "Deepcool MATREXX 55", price: 4000, maxGpuLength: 370, mbFormFactor: "ATX" },
        { id: 2, name: "Fractal Design Pop Air", price: 7000, maxGpuLength: 405, mbFormFactor: "ATX" },
        { id: 3, name: "Cooler Master MasterBox Q300L", price: 3500, maxGpuLength: 360, mbFormFactor: "mATX" }
    ]
};

// Текущие выбранные компоненты
let selectedComponents = {
    cpu: null,
    gpu: null,
    mb: null,
    ram: null,
    storage: null,
    psu: null,
    case: null
};

// Инициализация конфигуратора
document.addEventListener('DOMContentLoaded', function() {
    initializeComponentSelects();
    setupEventListeners();
    loadSavedConfiguration();
    updateSelectedComponentsList();
    calculateTotal();
    checkCompatibility();
});

// Заполнение выпадающих списков компонентами
function initializeComponentSelects() {
    for (const componentType in componentsData) {
        const select = document.getElementById(`${componentType}-select`);
        if (select) {
            // Очищаем список, оставляя только первый пустой option
            while (select.options.length > 1) {
                select.remove(1);
            }
            
            // Добавляем компоненты в список
            componentsData[componentType].forEach(component => {
                const option = document.createElement('option');
                option.value = component.id;
                option.textContent = `${component.name} - ${component.price.toLocaleString()}₽`;
                select.appendChild(option);
            });
        }
    }
}

// Настройка обработчиков событий
function setupEventListeners() {
    // Обработчики для выбора компонентов
    document.getElementById('cpu-select').addEventListener('change', function() {
        handleComponentSelection('cpu', this.value);
    });
    document.getElementById('gpu-select').addEventListener('change', function() {
        handleComponentSelection('gpu', this.value);
    });
    document.getElementById('mb-select').addEventListener('change', function() {
        handleComponentSelection('mb', this.value);
    });
    document.getElementById('ram-select').addEventListener('change', function() {
        handleComponentSelection('ram', this.value);
    });
    document.getElementById('storage-select').addEventListener('change', function() {
        handleComponentSelection('storage', this.value);
    });
    document.getElementById('psu-select').addEventListener('change', function() {
        handleComponentSelection('psu', this.value);
    });
    document.getElementById('case-select').addEventListener('change', function() {
        handleComponentSelection('case', this.value);
    });
    
    // Кнопки действий
    document.getElementById('reset-config').addEventListener('click', resetConfiguration);
    document.getElementById('save-config').addEventListener('click', saveConfiguration);
}

// Обработка выбора компонента
function handleComponentSelection(componentType, componentId) {
    const component = componentsData[componentType].find(comp => comp.id == componentId);
    if (component) {
        selectedComponents[componentType] = component;
        showComponentSpecs(componentType, component);
    } else {
        selectedComponents[componentType] = null;
        document.getElementById(`${componentType}-specs`).textContent = '';
    }
    
    updateSelectedComponentsList();
    calculateTotal();
    checkCompatibility();
}

// Показ характеристик компонента
function showComponentSpecs(componentType, component) {
    const specsElement = document.getElementById(`${componentType}-specs`);
    let specsText = '';
    
    switch(componentType) {
        case 'cpu':
            specsText = `Сокет: ${component.socket} | TDP: ${component.tdp}W`;
            break;
        case 'gpu':
            specsText = `Длина: ${component.length}mm | TDP: ${component.tdp}W`;
            break;
        case 'mb':
            specsText = `Сокет: ${component.socket} | Память: ${component.ramType} | Форм-фактор: ${component.formFactor}`;
            break;
        case 'ram':
            specsText = `Тип: ${component.type} | Частота: ${component.speed}MHz`;
            break;
        case 'storage':
            specsText = `Тип: ${component.type}`;
            break;
        case 'psu':
            specsText = `Мощность: ${component.wattage}W`;
            break;
        case 'case':
            specsText = `Макс. длина видеокарты: ${component.maxGpuLength}mm | Форм-фактор: ${component.mbFormFactor}`;
            break;
    }
    
    specsElement.textContent = specsText;
}

// Обновление списка выбранных компонентов
function updateSelectedComponentsList() {
    const container = document.getElementById('selected-components');
    const emptyMessage = container.querySelector('.empty-message');
    
    // Удаляем все существующие компоненты
    const existingComponents = container.querySelectorAll('.selected-component');
    existingComponents.forEach(comp => comp.remove());
    
    // Добавляем выбранные компоненты
    let hasComponents = false;
    
    for (const [type, component] of Object.entries(selectedComponents)) {
        if (component) {
            hasComponents = true;
            const componentElement = document.createElement('div');
            componentElement.className = 'selected-component';
            componentElement.innerHTML = `
                <div class="component-name-price">
                    <span class="name">${getComponentTypeName(type)}: ${component.name}</span>
                    <span class="price">${component.price.toLocaleString()}₽</span>
                </div>
                <button class="remove-btn" data-type="${type}">×</button>
            `;
            container.appendChild(componentElement);
        }
    }
    
    // Показываем/скрываем сообщение о пустой сборке
    if (emptyMessage) {
        emptyMessage.style.display = hasComponents ? 'none' : 'block';
    }
    
    // Добавляем обработчики для кнопок удаления
    container.querySelectorAll('.remove-btn').forEach(btn => {
        btn.addEventListener('click', function() {
            const type = this.getAttribute('data-type');
            removeComponent(type);
        });
    });
}

// Удаление компонента
function removeComponent(componentType) {
    selectedComponents[componentType] = null;
    document.getElementById(`${componentType}-select`).value = '';
    document.getElementById(`${componentType}-specs`).textContent = '';
    updateSelectedComponentsList();
    calculateTotal();
    checkCompatibility();
}

// Получение читаемого имени типа компонента
function getComponentTypeName(type) {
    const names = {
        cpu: 'Процессор',
        gpu: 'Видеокарта',
        mb: 'Материнская плата',
        ram: 'Оперативная память',
        storage: 'Накопитель',
        psu: 'Блок питания',
        case: 'Корпус'
    };
    return names[type] || type;
}

// Расчет общей стоимости
function calculateTotal() {
    let total = 0;
    
    for (const component of Object.values(selectedComponents)) {
        if (component && component.price) {
            total += component.price;
        }
    }
    
    document.getElementById('total-price').textContent = `${total.toLocaleString()}₽`;
}

// Проверка совместимости компонентов
function checkCompatibility() {
    const warnings = [];
    
    // Проверка, что все компоненты выбраны
    const selectedCount = Object.values(selectedComponents).filter(Boolean).length;
    if (selectedCount < 7) {
        warnings.push("Выбраны не все компоненты");
    }
    
    // Проверка совместимости процессора и материнской платы
    if (selectedComponents.cpu && selectedComponents.mb) {
        if (selectedComponents.cpu.socket !== selectedComponents.mb.socket) {
            warnings.push(`Несовместимость сокетов: ${selectedComponents.cpu.socket} ≠ ${selectedComponents.mb.socket}`);
        }
    }
    
    // Проверка совместимости оперативной памяти
    if (selectedComponents.ram && selectedComponents.mb) {
        if (selectedComponents.ram.type !== selectedComponents.mb.ramType) {
            warnings.push(`Несовместимость памяти: ${selectedComponents.ram.type} ≠ ${selectedComponents.mb.ramType}`);
        }
    }
    
    // Проверка мощности блока питания
    if (selectedComponents.psu) {
        const totalPower = calculateTotalPower();
        if (totalPower > selectedComponents.psu.wattage) {
            warnings.push(`Блок питания слабый: ${selectedComponents.psu.wattage}W < ~${totalPower}W`);
        }
    }
    
    // Проверка размера видеокарты
    if (selectedComponents.gpu && selectedComponents.case) {
        if (selectedComponents.gpu.length > selectedComponents.case.maxGpuLength) {
            warnings.push(`Видеокарта не поместится: ${selectedComponents.gpu.length}mm > ${selectedComponents.case.maxGpuLength}mm`);
        }
    }
    
    // Проверка форм-фактора материнской платы и корпуса
    if (selectedComponents.mb && selectedComponents.case) {
        if (!isFormFactorCompatible(selectedComponents.mb.formFactor, selectedComponents.case.mbFormFactor)) {
            warnings.push(`Несовместимость форм-факторов: ${selectedComponents.mb.formFactor} в ${selectedComponents.case.mbFormFactor}`);
        }
    }
    
    // Проверка поддержки NVMe
    if (selectedComponents.storage && selectedComponents.mb && selectedComponents.storage.type === "NVMe") {
        if (!selectedComponents.mb.hasM2) {
            warnings.push("Материнская плата не поддерживает NVMe накопители");
        }
    }
    
    // Обновление статуса совместимости
    const statusElement = document.getElementById('compatibility-status');
    if (warnings.length === 0) {
        statusElement.textContent = "✓ Все компоненты совместимы";
        statusElement.className = "compatibility-ok";
    } else {
        statusElement.innerHTML = "⚠ Есть проблемы:<br>" + warnings.join("<br>");
        statusElement.className = "compatibility-warning";
    }
}

// Расчет общего энергопотребления
function calculateTotalPower() {
    let total = 0;
    
    if (selectedComponents.cpu) total += selectedComponents.cpu.tdp || 65;
    if (selectedComponents.gpu) total += selectedComponents.gpu.tdp || 150;
    if (selectedComponents.ram) total += 15;
    if (selectedComponents.storage) total += 10;
    if (selectedComponents.mb) total += 30;
    
    // Добавляем запас 20%
    return Math.round(total * 1.2);
}

// Проверка совместимости форм-факторов
function isFormFactorCompatible(mbFormFactor, caseFormFactor) {
    const compatibility = {
        "ATX": ["ATX"],
        "mATX": ["ATX", "mATX"],
        "ITX": ["ATX", "mATX", "ITX"]
    };
    return compatibility[caseFormFactor]?.includes(mbFormFactor) || true;
}

// Сброс конфигурации
function resetConfiguration() {
    if (confirm('Вы уверены, что хотите сбросить конфигурацию?')) {
        selectedComponents = {
            cpu: null,
            gpu: null,
            mb: null,
            ram: null,
            storage: null,
            psu: null,
            case: null
        };
        
        // Сбрасываем выбор в select'ах
        document.querySelectorAll('.component-select').forEach(select => {
            select.value = '';
        });
        
        // Очищаем спецификации
        document.querySelectorAll('.component-specs').forEach(spec => {
            spec.textContent = '';
        });

        localStorage.removeItem('pcConfig');
        
        updateSelectedComponentsList();
        calculateTotal();
        checkCompatibility();
    }
}

// Сохранение конфигурации
function saveConfiguration() {
    const selectedCount = Object.values(selectedComponents).filter(Boolean).length;
    
    if (selectedCount === 0) {
        alert('Выберите хотя бы один компонент для сохранения');
        return;
    }
    
    if (selectedCount < 7) {
        if (!confirm('Выбраны не все компоненты. Сохранить текущую конфигурацию?')) {
            return;
        }
    }
    
    // Создаем упрощенный объект для сохранения (только ID компонентов)
    const configToSave = {
        components: {},
        totalPrice: Object.values(selectedComponents).reduce((sum, comp) => sum + (comp?.price || 0), 0),
        timestamp: new Date().toISOString()
    };
    
    // Сохраняем только ID выбранных компонентов
    for (const [type, component] of Object.entries(selectedComponents)) {
        if (component) {
            configToSave.components[type] = component.id;
        }
    }
    
    try {
        localStorage.setItem('pcConfig', JSON.stringify(configToSave));
        alert('Конфигурация успешно сохранена!');
        console.log('Сохраненная конфигурация:', configToSave);
    } catch (error) {
        alert('Ошибка при сохранении конфигурации: ' + error.message);
    }
}

// Загрузка сохраненной конфигурации
function loadSavedConfiguration() {
    try {
        const savedConfig = localStorage.getItem('pcConfig');
        if (savedConfig) {
            const config = JSON.parse(savedConfig);
            
            // Загружаем компоненты по их ID
            for (const [type, componentId] of Object.entries(config.components)) {
                const component = componentsData[type]?.find(comp => comp.id == componentId);
                if (component) {
                    selectedComponents[type] = component;
                    document.getElementById(`${type}-select`).value = componentId;
                    showComponentSpecs(type, component);
                }
            }
            
            console.log('Конфигурация загружена:', config);
        }
    } catch (error) {
        console.error('Ошибка при загрузке конфигурации:', error);
    }
}