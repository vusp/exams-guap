// Колода карточек: Операционные системы — Тесты (41 уникальный вопрос с интерактивным выбором ответа и пояснениями).
(function () {
  'use strict';

  var RAW_CARDS = [
  {
    "c": "Тест №1, №1m, №3m",
    "q": "В каких вычислительных системах (ВС) впервые появились системные программы?<ul class=\"q-options\"><li class=\"q-opt\" data-opt=\"А\" role=\"button\" tabindex=\"0\"><span class=\"opt-key\">А)</span> <span>ВС, ориентированные на работу с перфокартами.</span></li><li class=\"q-opt\" data-opt=\"Б\" role=\"button\" tabindex=\"0\"><span class=\"opt-key\">Б)</span> <span>ВС, ориентированные на работу с накопителями на магнитных лентах.</span></li><li class=\"q-opt\" data-opt=\"В\" role=\"button\" tabindex=\"0\"><span class=\"opt-key\">В)</span> <span>ВС пакетной обработки данных.</span></li><li class=\"q-opt\" data-opt=\"Г\" role=\"button\" tabindex=\"0\"><span class=\"opt-key\">Г)</span> <span>Мультипрограммные ВС.</span></li></ul>",
    "a": "<p><strong>В)</strong> ВС пакетной обработки данных.</p><p class=\"answer-note\">Монитор пакетной обработки стал первой системной (управляющей) программой: он автоматически отслеживал завершение одного задания и загружал следующее.</p>",
    "correct": [
      "В"
    ]
  },
  {
    "c": "Тест №1, №1m",
    "q": "В каком состоянии процесс ждёт доступа к процессору?<ul class=\"q-options\"><li class=\"q-opt\" data-opt=\"А\" role=\"button\" tabindex=\"0\"><span class=\"opt-key\">А)</span> <span>В состоянии блокировки.</span></li><li class=\"q-opt\" data-opt=\"Б\" role=\"button\" tabindex=\"0\"><span class=\"opt-key\">Б)</span> <span>В состоянии готовности.</span></li><li class=\"q-opt\" data-opt=\"В\" role=\"button\" tabindex=\"0\"><span class=\"opt-key\">В)</span> <span>В состоянии выполнения.</span></li></ul>",
    "a": "<p><strong>Б)</strong> В состоянии готовности.</p><p class=\"answer-note\">В состоянии готовности процессу уже выделены (или доступны) все необходимые ресурсы, кроме самого процессора — он ждёт своей очереди на выполнение.</p>",
    "correct": [
      "Б"
    ]
  },
  {
    "c": "Тест №1, №1m, №2m",
    "q": "Что значит сохранить состояние прерываемой программы?<ul class=\"q-options\"><li class=\"q-opt\" data-opt=\"А\" role=\"button\" tabindex=\"0\"><span class=\"opt-key\">А)</span> <span>Сохранить в специальной области памяти код программы.</span></li><li class=\"q-opt\" data-opt=\"Б\" role=\"button\" tabindex=\"0\"><span class=\"opt-key\">Б)</span> <span>Сохранить в специальной области памяти содержимое некоторых регистров процессора.</span></li><li class=\"q-opt\" data-opt=\"В\" role=\"button\" tabindex=\"0\"><span class=\"opt-key\">В)</span> <span>Сохранить в специальной области памяти промежуточные результаты выполнения программы.</span></li></ul>",
    "a": "<p><strong>Б)</strong> Сохранить в специальной области памяти содержимое некоторых регистров процессора.</p><p class=\"answer-note\">При прерывании сохраняется контекст процесса — содержимое регистров процессора (прежде всего счётчика команд), чтобы затем корректно вернуться к выполнению.</p>",
    "correct": [
      "Б"
    ]
  },
  {
    "c": "Тест №1, №1m",
    "q": "Каким образом осуществляется переход из пользовательского режима в привилегированный?<ul class=\"q-options\"><li class=\"q-opt\" data-opt=\"А\" role=\"button\" tabindex=\"0\"><span class=\"opt-key\">А)</span> <span>Аппаратно-программным.</span></li><li class=\"q-opt\" data-opt=\"Б\" role=\"button\" tabindex=\"0\"><span class=\"opt-key\">Б)</span> <span>Аппаратным.</span></li><li class=\"q-opt\" data-opt=\"В\" role=\"button\" tabindex=\"0\"><span class=\"opt-key\">В)</span> <span>Программным.</span></li></ul>",
    "a": "<p><strong>Б)</strong> Аппаратным.</p><p class=\"answer-note\">В книге переход инициируется системным вызовом (API), а физически выполняется аппаратными средствами процессора; в тестовом ключе указан именно аппаратный вариант.</p>",
    "correct": [
      "Б"
    ]
  },
  {
    "c": "Тест №1, №1m",
    "q": "Что такое коэффициент мультипрограммирования?<ul class=\"q-options\"><li class=\"q-opt\" data-opt=\"А\" role=\"button\" tabindex=\"0\"><span class=\"opt-key\">А)</span> <span>Число параллельно выполняемых задач в ВС.</span></li><li class=\"q-opt\" data-opt=\"Б\" role=\"button\" tabindex=\"0\"><span class=\"opt-key\">Б)</span> <span>Число задач, одновременно находящихся в ОП.</span></li><li class=\"q-opt\" data-opt=\"В\" role=\"button\" tabindex=\"0\"><span class=\"opt-key\">В)</span> <span>Число задач, находящихся в очереди готовности.</span></li></ul>",
    "a": "<p><strong>Б)</strong> Число задач, одновременно находящихся в ОП.</p><p class=\"answer-note\">Число задач, одновременно загруженных в ОП, называется коэффициентом мультипрограммирования (для загрузки ЦП на 90% нужно 4–5 задач).</p>",
    "correct": [
      "Б"
    ]
  },
  {
    "c": "Тест №1, №1m, №2, №2m, №3m",
    "q": "Что является загружаемым в память объектом при сегментно-страничной организации памяти?<ul class=\"q-options\"><li class=\"q-opt\" data-opt=\"А\" role=\"button\" tabindex=\"0\"><span class=\"opt-key\">А)</span> <span>Код задачи целиком.</span></li><li class=\"q-opt\" data-opt=\"Б\" role=\"button\" tabindex=\"0\"><span class=\"opt-key\">Б)</span> <span>Страница задачи.</span></li><li class=\"q-opt\" data-opt=\"В\" role=\"button\" tabindex=\"0\"><span class=\"opt-key\">В)</span> <span>Страница, входящая в состав одного из сегментов задачи.</span></li><li class=\"q-opt\" data-opt=\"Г\" role=\"button\" tabindex=\"0\"><span class=\"opt-key\">Г)</span> <span>Сегмент задачи.</span></li></ul>",
    "a": "<p><strong>В)</strong> Страница, входящая в состав одного из сегментов задачи.</p><p class=\"answer-note\">Физическая память представляется как набор страниц фиксированного размера, поэтому загружаемой в ОП единицей служит страница внутри сегмента.</p>",
    "correct": [
      "В"
    ]
  },
  {
    "c": "Тест №1, №1m",
    "q": "Какой недостаток имеет метод синхронизации параллельных процессов с помощью команды «Проверка и установка»?<ul class=\"q-options\"><li class=\"q-opt\" data-opt=\"А\" role=\"button\" tabindex=\"0\"><span class=\"opt-key\">А)</span> <span>В некоторых ситуациях процесс не может завершиться.</span></li><li class=\"q-opt\" data-opt=\"Б\" role=\"button\" tabindex=\"0\"><span class=\"opt-key\">Б)</span> <span>В некоторых ситуациях процесс не может войти в свой критический интервал.</span></li><li class=\"q-opt\" data-opt=\"В\" role=\"button\" tabindex=\"0\"><span class=\"opt-key\">В)</span> <span>Эффект «активного ожидания».</span></li></ul>",
    "a": "<p><strong>В)</strong> Эффект «активного ожидания».</p><p class=\"answer-note\">В ожидании входа в критическую секцию процесс крутится в цикле while и впустую тратит процессорное время.</p>",
    "correct": [
      "В"
    ]
  },
  {
    "c": "Тест №1, №1m",
    "q": "Перед вами процедура чтения для решения задачи «Читатели-Писатели». Какой отрицательный эффект произойдет, если в этом решении будет отсутствовать подчёркнутая операция?<pre class=\"q-code\">Var S, W : semaphore;\n    count_r: integer;\nProcedure Reader;\nBegin\n  P(S); count_r := count_r + 1;\n  If count_r = 1 then P(W);\n  <u>V(S);</u>\n  Read_DB;\n  P(S); count_r := count_r - 1;\n  If count_r = 0 then V(W);\n  V(S);\nEnd;\nProcedure Writer;\nBegin P(W); write_DB; V(W); End;\nBegin S := 1; W := 1; count_r := 0; End.</pre><ul class=\"q-options\"><li class=\"q-opt\" data-opt=\"А\" role=\"button\" tabindex=\"0\"><span class=\"opt-key\">А)</span> <span>Нарушится требование монопольности записи в базу.</span></li><li class=\"q-opt\" data-opt=\"Б\" role=\"button\" tabindex=\"0\"><span class=\"opt-key\">Б)</span> <span>Нарушится требование запрета записи при параллельном чтении из базы.</span></li><li class=\"q-opt\" data-opt=\"В\" role=\"button\" tabindex=\"0\"><span class=\"opt-key\">В)</span> <span>Нарушится возможность параллельного чтения.</span></li></ul>",
    "a": "<p><strong>В)</strong> Нарушится возможность параллельного чтения.</p><p class=\"answer-note\">Операция V(S) сразу после увеличения count_r освобождает доступ к счётчику; без неё первый читатель не отпустит семафор S, и другие читатели заблокируются до конца чтения.</p>",
    "correct": [
      "В"
    ]
  },
  {
    "c": "Тест №1, №1m, №2m",
    "q": "Условие взаимного исключения при тупике можно подавить неограниченно разделяя все виды ресурсов. Какой ресурс из перечисленных нельзя неограниченно разделять?<ul class=\"q-options\"><li class=\"q-opt\" data-opt=\"А\" role=\"button\" tabindex=\"0\"><span class=\"opt-key\">А)</span> <span>Процессор.</span></li><li class=\"q-opt\" data-opt=\"Б\" role=\"button\" tabindex=\"0\"><span class=\"opt-key\">Б)</span> <span>Винчестер.</span></li><li class=\"q-opt\" data-opt=\"В\" role=\"button\" tabindex=\"0\"><span class=\"opt-key\">В)</span> <span>Переменные.</span></li><li class=\"q-opt\" data-opt=\"Г\" role=\"button\" tabindex=\"0\"><span class=\"opt-key\">Г)</span> <span>Драйвера.</span></li></ul>",
    "a": "<p><strong>В)</strong> Переменные.</p><p class=\"answer-note\">Разделяемые переменные в критических секциях нельзя изменять одновременно — иначе теряются обновления (в отличие от повторно входимого кода или драйверов).</p>",
    "correct": [
      "В"
    ]
  },
  {
    "c": "Тест №1, №1m",
    "q": "Почему важным является требование унификации интерфейса драйверов с другими модулями операционной системы?<ul class=\"q-options\"><li class=\"q-opt\" data-opt=\"А\" role=\"button\" tabindex=\"0\"><span class=\"opt-key\">А)</span> <span>Отсутствие такой унификации не позволяет включать новые драйвера в состав операционной системы.</span></li><li class=\"q-opt\" data-opt=\"Б\" role=\"button\" tabindex=\"0\"><span class=\"opt-key\">Б)</span> <span>Отсутствие такой унификации снижает производительность операционной системы.</span></li><li class=\"q-opt\" data-opt=\"В\" role=\"button\" tabindex=\"0\"><span class=\"opt-key\">В)</span> <span>Отсутствие такой унификации снижает безопасность вычислительной системы.</span></li></ul>",
    "a": "<p><strong>А)</strong> Отсутствие такой унификации не позволяет включать новые драйвера в состав операционной системы.</p><p class=\"answer-note\">Стандартизированный интерфейс «ядро — драйвер» позволяет подключать новые драйверы без перекомпиляции и изменения кода ядра ОС.</p>",
    "correct": [
      "А"
    ]
  },
  {
    "c": "Тест №1, №1m",
    "q": "Как задаётся размер буфера при использовании асинхронных коммуникационных примитивов?<ul class=\"q-options\"><li class=\"q-opt\" data-opt=\"А\" role=\"button\" tabindex=\"0\"><span class=\"opt-key\">А)</span> <span>Размер буфера определяется при выполнении примитивов <code>send()</code> и <code>receive()</code>.</span></li><li class=\"q-opt\" data-opt=\"Б\" role=\"button\" tabindex=\"0\"><span class=\"opt-key\">Б)</span> <span>Ядро ОС задаёт стандартный размер буфера.</span></li><li class=\"q-opt\" data-opt=\"В\" role=\"button\" tabindex=\"0\"><span class=\"opt-key\">В)</span> <span>С помощью специального примитива <code>creat_buffer()</code>.</span></li></ul>",
    "a": "<p><strong>В)</strong> С помощью специального примитива <code>create_buffer()</code>.</p><p class=\"answer-note\">В курсе (по материалам лекций, которых нет в самом пособии Кучина) для асинхронного обмена выделение буфера связывают с отдельным примитивом создания буфера.</p>",
    "correct": [
      "В"
    ]
  },
  {
    "c": "Тест №1, №1m, №3m",
    "q": "В чём назначение стабов при использовании удалённых процедур?<ul class=\"q-options\"><li class=\"q-opt\" data-opt=\"А\" role=\"button\" tabindex=\"0\"><span class=\"opt-key\">А)</span> <span>Выполнение кода удалённой процедуры.</span></li><li class=\"q-opt\" data-opt=\"Б\" role=\"button\" tabindex=\"0\"><span class=\"opt-key\">Б)</span> <span>Конвертация параметров вызываемой процедуры в формат сообщений.</span></li><li class=\"q-opt\" data-opt=\"В\" role=\"button\" tabindex=\"0\"><span class=\"opt-key\">В)</span> <span>Анализ параметров удалённой процедуры.</span></li></ul>",
    "a": "<p><strong>Б)</strong> Конвертация параметров вызываемой процедуры в формат сообщений.</p><p class=\"answer-note\">Клиентский и серверный стабы выполняют маршалинг/демаршалинг — упаковывают параметры и результаты в сетевые сообщения и распаковывают их обратно.</p>",
    "correct": [
      "Б"
    ]
  },
  {
    "c": "Тест №1, №1m, №2m",
    "q": "Для чего используются «невидимые» регистры процессора <code>i86</code> при сегментной организации памяти?<ul class=\"q-options\"><li class=\"q-opt\" data-opt=\"А\" role=\"button\" tabindex=\"0\"><span class=\"opt-key\">А)</span> <span>Для хранения начального адреса сегмента.</span></li><li class=\"q-opt\" data-opt=\"Б\" role=\"button\" tabindex=\"0\"><span class=\"opt-key\">Б)</span> <span>Для хранения значения селектора.</span></li><li class=\"q-opt\" data-opt=\"В\" role=\"button\" tabindex=\"0\"><span class=\"opt-key\">В)</span> <span>Для хранения «текущего» дескриптора сегмента.</span></li></ul>",
    "a": "<p><strong>В)</strong> Для хранения «текущего» дескриптора сегмента.</p><p class=\"answer-note\">Эти 8-байтовые кэширующие регистры хранят дескриптор текущего сегмента, чтобы при повторных обращениях не читать таблицы GDT/LDT заново.</p>",
    "correct": [
      "В"
    ]
  },
  {
    "c": "Тест №1, №1m",
    "q": "Для каких целей используются дескрипторы - шлюзы?<ul class=\"q-options\"><li class=\"q-opt\" data-opt=\"А\" role=\"button\" tabindex=\"0\"><span class=\"opt-key\">А)</span> <span>Для обращения к кодовым сегментам прикладных задач.</span></li><li class=\"q-opt\" data-opt=\"Б\" role=\"button\" tabindex=\"0\"><span class=\"opt-key\">Б)</span> <span>При переключении задач.</span></li><li class=\"q-opt\" data-opt=\"В\" role=\"button\" tabindex=\"0\"><span class=\"opt-key\">В)</span> <span>Для реализации системных вызовов.</span></li></ul>",
    "a": "<p><strong>В)</strong> Для реализации системных вызовов.</p><p class=\"answer-note\">Шлюзы (вентили) обеспечивают контролируемый вход в более привилегированные неподчинённые сегменты ядра ОС (системные вызовы); в теории они также используются при переключении задач, но в ключе теста отмечен вариант В.</p>",
    "correct": [
      "В"
    ]
  },
  {
    "c": "Тест №1m, №2, №2m",
    "q": "Какой из нижеуказанных типов ресурсов можно считать потребляемым?<ul class=\"q-options\"><li class=\"q-opt\" data-opt=\"А\" role=\"button\" tabindex=\"0\"><span class=\"opt-key\">А)</span> <span>Переменная.</span></li><li class=\"q-opt\" data-opt=\"Б\" role=\"button\" tabindex=\"0\"><span class=\"opt-key\">Б)</span> <span>Сигнал.</span></li><li class=\"q-opt\" data-opt=\"В\" role=\"button\" tabindex=\"0\"><span class=\"opt-key\">В)</span> <span>Код функции.</span></li><li class=\"q-opt\" data-opt=\"Г\" role=\"button\" tabindex=\"0\"><span class=\"opt-key\">Г)</span> <span>Файл.</span></li></ul>",
    "a": "<p><strong>Б)</strong> Сигнал.</p><p class=\"answer-note\">Потребляемый ресурс (сигналы, сообщения) после использования одним процессом исчезает из системы, в отличие от воспроизводимых ресурсов (ЦП, файлы, память).</p>",
    "correct": [
      "Б"
    ]
  },
  {
    "c": "Тест №1m, №3m",
    "q": "Какие программные модули из ниже перечисленных не войдут в состав ядра ОС?<ul class=\"q-options\"><li class=\"q-opt\" data-opt=\"А\" role=\"button\" tabindex=\"0\"><span class=\"opt-key\">А)</span> <span>Модули, связанные с обработкой прерываний.</span></li><li class=\"q-opt\" data-opt=\"Б\" role=\"button\" tabindex=\"0\"><span class=\"opt-key\">Б)</span> <span>Модули сортировки внешней памяти.</span></li><li class=\"q-opt\" data-opt=\"В\" role=\"button\" tabindex=\"0\"><span class=\"opt-key\">В)</span> <span>Модули, связанные с переключением задач.</span></li><li class=\"q-opt\" data-opt=\"Г\" role=\"button\" tabindex=\"0\"><span class=\"opt-key\">Г)</span> <span>Модули планирования операций ввода/вывода.</span></li></ul>",
    "a": "<p><strong>Б)</strong> Модули сортировки внешней памяти.</p><p class=\"answer-note\">В ядро входят только частые резидентные модули распределения ресурсов; вспомогательные дискрезидентные функции (сортировка, сжатие, архивирование) выносятся за его пределы.</p>",
    "correct": [
      "Б"
    ]
  },
  {
    "c": "Тест №1m, №2, №2m",
    "q": "В алгоритмах каких семафорных операций используется переменная, указывающая число заблокированных процессов?<ul class=\"q-options\"><li class=\"q-opt\" data-opt=\"А\" role=\"button\" tabindex=\"0\"><span class=\"opt-key\">А)</span> <span>Операции закрытия и открытия числового семафора.</span></li><li class=\"q-opt\" data-opt=\"Б\" role=\"button\" tabindex=\"0\"><span class=\"opt-key\">Б)</span> <span>Операции закрытия и открытия двоичного семафора.</span></li><li class=\"q-opt\" data-opt=\"В\" role=\"button\" tabindex=\"0\"><span class=\"opt-key\">В)</span> <span>Только операция закрытия числового семафора.</span></li><li class=\"q-opt\" data-opt=\"Г\" role=\"button\" tabindex=\"0\"><span class=\"opt-key\">Г)</span> <span>Только операция открытия числового семафора.</span></li></ul>",
    "a": "<p><strong>Б)</strong> Операции закрытия и открытия двоичного семафора.</p><p class=\"answer-note\">В алгоритме двоичного семафора из пособия используется переменная L — длина очереди заблокированных процессов; в числовом семафоре достаточно самого значения S.</p>",
    "correct": [
      "Б"
    ]
  },
  {
    "c": "Тест №1m, №3m",
    "q": "Какую функцию выполняет супервизор ввода/вывода?<ul class=\"q-options\"><li class=\"q-opt\" data-opt=\"А\" role=\"button\" tabindex=\"0\"><span class=\"opt-key\">А)</span> <span>Управление конкретными устройствами ввода/вывода.</span></li><li class=\"q-opt\" data-opt=\"Б\" role=\"button\" tabindex=\"0\"><span class=\"opt-key\">Б)</span> <span>Непосредственным планированием работы всего множества устройств вычислительной системы.</span></li><li class=\"q-opt\" data-opt=\"В\" role=\"button\" tabindex=\"0\"><span class=\"opt-key\">В)</span> <span>Планирование запуском и приостановкой всего множества драйверов.</span></li></ul>",
    "a": "<p><strong>В)</strong> Планирование запуском и приостановкой всего множества драйверов.</p><p class=\"answer-note\">Супервизор ввода-вывода (диспетчер прерываний) по приоритетной схеме планирует запуск и приостановку драйверов, чтобы минимизировать нагрузку на ЦП.</p>",
    "correct": [
      "В"
    ]
  },
  {
    "c": "Тест №1m, №2, №2m",
    "q": "В чём основной недостаток динамического связывания при использовании удалённых процедур?<ul class=\"q-options\"><li class=\"q-opt\" data-opt=\"А\" role=\"button\" tabindex=\"0\"><span class=\"opt-key\">А)</span> <span>Высокие накладные расходы для организации выполнения удалённых процедур.</span></li><li class=\"q-opt\" data-opt=\"Б\" role=\"button\" tabindex=\"0\"><span class=\"opt-key\">Б)</span> <span>Низкая производительность при выполнении удалённых процедур.</span></li><li class=\"q-opt\" data-opt=\"В\" role=\"button\" tabindex=\"0\"><span class=\"opt-key\">В)</span> <span>Усложнённое программирование пользовательских процессов, использующих вызовы удалённых процедур.</span></li></ul>",
    "a": "<p><strong>А)</strong> Высокие накладные расходы для организации выполнения удалённых процедур.</p><p class=\"answer-note\">При динамическом связывании клиент перед обращением к удалённой процедуре должен дополнительно опрашивать службу регистрации портов (portmapper/rpcbind), что создаёт накладные расходы.</p>",
    "correct": [
      "А"
    ]
  },
  {
    "c": "Тест №1m, №3m",
    "q": "В какой таблице хранятся дескрипторы <code>TSS</code>?<ul class=\"q-options\"><li class=\"q-opt\" data-opt=\"А\" role=\"button\" tabindex=\"0\"><span class=\"opt-key\">А)</span> <span><code>GDT</code>.</span></li><li class=\"q-opt\" data-opt=\"Б\" role=\"button\" tabindex=\"0\"><span class=\"opt-key\">Б)</span> <span><code>LDT</code>.</span></li><li class=\"q-opt\" data-opt=\"В\" role=\"button\" tabindex=\"0\"><span class=\"opt-key\">В)</span> <span><code>IDT</code>.</span></li></ul>",
    "a": "<p><strong>А)</strong> <code>GDT</code>.</p><p class=\"answer-note\">Дескрипторы всех сегментов состояния задач (TSS) в архитектуре i80x86 всегда размещаются в глобальной таблице дескрипторов GDT.</p>",
    "correct": [
      "А"
    ]
  },
  {
    "c": "Тест №2, №2m",
    "q": "Какова основная цель мультипрограммных ВС?<ul class=\"q-options\"><li class=\"q-opt\" data-opt=\"А\" role=\"button\" tabindex=\"0\"><span class=\"opt-key\">А)</span> <span>Повышение надёжности функционирования ВС.</span></li><li class=\"q-opt\" data-opt=\"Б\" role=\"button\" tabindex=\"0\"><span class=\"opt-key\">Б)</span> <span>Повышение производительности ВС.</span></li><li class=\"q-opt\" data-opt=\"В\" role=\"button\" tabindex=\"0\"><span class=\"opt-key\">В)</span> <span>Улучшение сервиса для пользователей ВС.</span></li></ul>",
    "a": "<p><strong>Б)</strong> Повышение производительности ВС.</p><p class=\"answer-note\">Мультипрограммный режим минимизирует простои процессора при операциях ввода-вывода и тем самым повышает общую пропускную способность (производительность) ВС.</p>",
    "correct": [
      "Б"
    ]
  },
  {
    "c": "Тест №2, №2m, №3m",
    "q": "Какая дисциплина обслуживания прерываний не требует выполнения прерываний самих обработчиков прерываний?<ul class=\"q-options\"><li class=\"q-opt\" data-opt=\"А\" role=\"button\" tabindex=\"0\"><span class=\"opt-key\">А)</span> <span>На основе абсолютных приоритетов.</span></li><li class=\"q-opt\" data-opt=\"Б\" role=\"button\" tabindex=\"0\"><span class=\"opt-key\">Б)</span> <span>На основе относительных приоритетов.</span></li><li class=\"q-opt\" data-opt=\"В\" role=\"button\" tabindex=\"0\"><span class=\"opt-key\">В)</span> <span><code>LCFS</code>.</span></li></ul>",
    "a": "<p><strong>Б)</strong> На основе относительных приоритетов.</p><p class=\"answer-note\">При относительных приоритетах работа текущего обработчика не прерывается даже запросом с более высоким приоритетом — новый запрос обслуживается после завершения текущего.</p>",
    "correct": [
      "Б"
    ]
  },
  {
    "c": "Тест №2, №2m",
    "q": "При микроядерной архитектуре ОС, какая характеристика ВС ухудшается?<ul class=\"q-options\"><li class=\"q-opt\" data-opt=\"А\" role=\"button\" tabindex=\"0\"><span class=\"opt-key\">А)</span> <span>Переносимость.</span></li><li class=\"q-opt\" data-opt=\"Б\" role=\"button\" tabindex=\"0\"><span class=\"opt-key\">Б)</span> <span>Расширяемость.</span></li><li class=\"q-opt\" data-opt=\"В\" role=\"button\" tabindex=\"0\"><span class=\"opt-key\">В)</span> <span>Производительность.</span></li><li class=\"q-opt\" data-opt=\"Г\" role=\"button\" tabindex=\"0\"><span class=\"opt-key\">Г)</span> <span>Надёжность.</span></li></ul>",
    "a": "<p><strong>В)</strong> Производительность.</p><p class=\"answer-note\">В микроядерной ОС для одного запроса клиента нужно минимум дважды переходить в режим ядра и обратно (клиент → микроядро → сервер → микроядро → клиент), что замедляет работу.</p>",
    "correct": [
      "В"
    ]
  },
  {
    "c": "Тест №2, №2m",
    "q": "Какая стратегия распределения разделами является оптимальной с точки зрения минимизации уровня фрагментации?<ul class=\"q-options\"><li class=\"q-opt\" data-opt=\"А\" role=\"button\" tabindex=\"0\"><span class=\"opt-key\">А)</span> <span>Распределение разделами с подвижными границами.</span></li><li class=\"q-opt\" data-opt=\"Б\" role=\"button\" tabindex=\"0\"><span class=\"opt-key\">Б)</span> <span>Распределение подвижными разделами.</span></li><li class=\"q-opt\" data-opt=\"В\" role=\"button\" tabindex=\"0\"><span class=\"opt-key\">В)</span> <span>Распределение фиксированными разделами.</span></li></ul>",
    "a": "<p><strong>Б)</strong> Распределение подвижными разделами.</p><p class=\"answer-note\">При сдвиге (смещении) кодов загруженных задач свободные участки сливаются в одну непрерывную область, но на практике метод не применяется из-за проблем с асинхронным вводом-выводом.</p>",
    "correct": [
      "Б"
    ]
  },
  {
    "c": "Тест №2, №2m",
    "q": "Зачем в операциях с почтовыми ящиками используется механизм тайм-аута?<ul class=\"q-options\"><li class=\"q-opt\" data-opt=\"А\" role=\"button\" tabindex=\"0\"><span class=\"opt-key\">А)</span> <span>Для определения времени выполнения операции.</span></li><li class=\"q-opt\" data-opt=\"Б\" role=\"button\" tabindex=\"0\"><span class=\"opt-key\">Б)</span> <span>Для определения факта получения или неполучения сообщения процессом-получателем.</span></li><li class=\"q-opt\" data-opt=\"В\" role=\"button\" tabindex=\"0\"><span class=\"opt-key\">В)</span> <span>Для того, чтобы процесс-отправитель смог всегда получить ответ от процесса-получателя и продолжить своё выполнение.</span></li></ul>",
    "a": "<p><strong>В)</strong> Для того, чтобы процесс-отправитель смог продолжить своё выполнение, не ожидая ответа бесконечно.</p><p class=\"answer-note\">Метки времени позволяют управляющей процедуре удалять старые непрочитанные сообщения, освобождать гнёзда и отправлять пустые ответы/подтверждения, исключая бесконечное ожидание.</p>",
    "correct": [
      "В"
    ]
  },
  {
    "c": "Тест №2, №2m, №3m",
    "q": "Почему алгоритм «Банкира» не нашёл практического применения?<ul class=\"q-options\"><li class=\"q-opt\" data-opt=\"А\" role=\"button\" tabindex=\"0\"><span class=\"opt-key\">А)</span> <span>Данный алгоритм не гарантирует обход опасного состояния.</span></li><li class=\"q-opt\" data-opt=\"Б\" role=\"button\" tabindex=\"0\"><span class=\"opt-key\">Б)</span> <span>Данный алгоритм выполняется слишком медленно, а использовать его надо часто.</span></li><li class=\"q-opt\" data-opt=\"В\" role=\"button\" tabindex=\"0\"><span class=\"opt-key\">В)</span> <span>Данный алгоритм требует использования значительных ресурсов.</span></li></ul>",
    "a": "<p><strong>Б)</strong> Данный алгоритм выполняется слишком медленно, а использовать его надо часто.</p><p class=\"answer-note\">Алгоритм банкира запускается при каждом запросе ресурса (и медленнее всего работает вблизи тупика), а также требует заранее знать запросы всех процессов.</p>",
    "correct": [
      "Б"
    ]
  },
  {
    "c": "Тест №2, №2m",
    "q": "Чем отличаются друг от друга разные файловые системы?<ul class=\"q-options\"><li class=\"q-opt\" data-opt=\"А\" role=\"button\" tabindex=\"0\"><span class=\"opt-key\">А)</span> <span>Функциональной направленностью.</span></li><li class=\"q-opt\" data-opt=\"Б\" role=\"button\" tabindex=\"0\"><span class=\"opt-key\">Б)</span> <span>Информационной структурой во внешней памяти.</span></li><li class=\"q-opt\" data-opt=\"В\" role=\"button\" tabindex=\"0\"><span class=\"opt-key\">В)</span> <span>Способом обращения из пользовательских программ.</span></li></ul>",
    "a": "<p><strong>Б)</strong> Информационной структурой во внешней памяти.</p><p class=\"answer-note\">Разные файловые системы отличаются именно организацией данных, каталогов и служебных структур на внешнем носителе (при этом унифицированный API ОС остаётся прежним).</p>",
    "correct": [
      "Б"
    ]
  },
  {
    "c": "Тест №2, №2m",
    "q": "Какие недостатки имеет способ адресации узлов в сети с помощью <code>IP</code> адресов?<ul class=\"q-options\"><li class=\"q-opt\" data-opt=\"А\" role=\"button\" tabindex=\"0\"><span class=\"opt-key\">А)</span> <span>Повышает интенсивность трафика в сети.</span></li><li class=\"q-opt\" data-opt=\"Б\" role=\"button\" tabindex=\"0\"><span class=\"opt-key\">Б)</span> <span>Усложняет процесс маршрутизации в сети при передаче сообщений.</span></li><li class=\"q-opt\" data-opt=\"В\" role=\"button\" tabindex=\"0\"><span class=\"opt-key\">В)</span> <span>Жёстко задаёт привязку к конкретному компьютеру в сети.</span></li></ul>",
    "a": "<p><strong>В)</strong> Жёстко задаёт привязку к конкретному компьютеру в сети.</p><p class=\"answer-note\">IP-адрес идентифицирует конкретный узел (сетевой интерфейс) в составной сети, поэтому жёстко привязывает обращение к определённой машине.</p>",
    "correct": [
      "В"
    ]
  },
  {
    "c": "Тест №2, №2m, №3m",
    "q": "Каким образом прикладная задача может обратиться к ядру ОС?<ul class=\"q-options\"><li class=\"q-opt\" data-opt=\"А\" role=\"button\" tabindex=\"0\"><span class=\"opt-key\">А)</span> <span>Используя механизм переключения задач <code>i86</code>.</span></li><li class=\"q-opt\" data-opt=\"Б\" role=\"button\" tabindex=\"0\"><span class=\"opt-key\">Б)</span> <span>Используя специальные дескрипторы – шлюзы.</span></li><li class=\"q-opt\" data-opt=\"В\" role=\"button\" tabindex=\"0\"><span class=\"opt-key\">В)</span> <span>Используя прямое обращение к системным кодовым сегментам.</span></li></ul>",
    "a": "<p><strong>Б)</strong> Используя специальные дескрипторы - шлюзы.</p><p class=\"answer-note\">Пользовательский код с меньшими привилегиями не может напрямую перейти в неподчинённый сегмент ядра — для контролируемого вызова используются специальные дескрипторы-шлюзы.</p>",
    "correct": [
      "Б"
    ]
  },
  {
    "c": "Тест №2, №2m",
    "q": "Сколько механизмов кэширования имеет процессор <code>i86</code>?<ul class=\"q-options\"><li class=\"q-opt\" data-opt=\"А\" role=\"button\" tabindex=\"0\"><span class=\"opt-key\">А)</span> <span>2.</span></li><li class=\"q-opt\" data-opt=\"Б\" role=\"button\" tabindex=\"0\"><span class=\"opt-key\">Б)</span> <span>3.</span></li><li class=\"q-opt\" data-opt=\"В\" role=\"button\" tabindex=\"0\"><span class=\"opt-key\">В)</span> <span>4.</span></li></ul>",
    "a": "<p><strong>Б)</strong> 3.</p><p class=\"answer-note\">В пособии выделены 3 механизма кэширования i80x86: скрытые регистры селекторов (дескрипторы сегментов), буфер TLB (дескрипторы страниц) и кэш первого уровня L1 (данные и команды).</p>",
    "correct": [
      "Б"
    ]
  },
  {
    "c": "Тест №2m, №3m",
    "q": "Какая дисциплина диспетчеризации будет оптимальной, если необходимо обеспечить равный доступ к выполнению задач со всех рабочих мест во многотерминальной ВС?<ul class=\"q-options\"><li class=\"q-opt\" data-opt=\"А\" role=\"button\" tabindex=\"0\"><span class=\"opt-key\">А)</span> <span><code>LCFS</code>.</span></li><li class=\"q-opt\" data-opt=\"Б\" role=\"button\" tabindex=\"0\"><span class=\"opt-key\">Б)</span> <span><code>RR</code>.</span></li><li class=\"q-opt\" data-opt=\"В\" role=\"button\" tabindex=\"0\"><span class=\"opt-key\">В)</span> <span><code>SJN</code>.</span></li><li class=\"q-opt\" data-opt=\"Г\" role=\"button\" tabindex=\"0\"><span class=\"opt-key\">Г)</span> <span><code>SRT</code>.</span></li></ul>",
    "a": "<p><strong>Б)</strong> <code>RR</code>.</p><p class=\"answer-note\">Циклическая дисциплина Round Robin выделяет каждому процессу одинаковый квант процессорного времени, а незавершённые задачи возвращает в конец очереди готовности.</p>",
    "correct": [
      "Б"
    ]
  },
  {
    "c": "Тест №2m, №3m",
    "q": "Какие возможности предоставляет использование мониторов для параллельных процессов?<ul class=\"q-options\"><li class=\"q-opt\" data-opt=\"А\" role=\"button\" tabindex=\"0\"><span class=\"opt-key\">А)</span> <span>Ускоряет их выполнение.</span></li><li class=\"q-opt\" data-opt=\"Б\" role=\"button\" tabindex=\"0\"><span class=\"opt-key\">Б)</span> <span>Повышает надёжность выполнения за счёт уменьшения вероятности наступления тупика.</span></li><li class=\"q-opt\" data-opt=\"В\" role=\"button\" tabindex=\"0\"><span class=\"opt-key\">В)</span> <span>Упрощает программирование за счёт отсутствия критических секций в коде процессов, использующих мониторы.</span></li></ul>",
    "a": "<p><strong>В)</strong> Упрощает программирование за счёт отсутствия критических секций в коде процессов, использующих мониторы.</p><p class=\"answer-note\">Монитор Хоара инкапсулирует общие данные и процедуры доступа к ним (внутри одновременно работает только 1 процесс), поэтому в коде самих процессов не нужно явно писать критические секции.</p>",
    "correct": [
      "В"
    ]
  },
  {
    "c": "Тест №2m, №3m",
    "q": "При использовании <code>TLB</code> в линейном адресе выделяется поле индекса, для чего?<ul class=\"q-options\"><li class=\"q-opt\" data-opt=\"А\" role=\"button\" tabindex=\"0\"><span class=\"opt-key\">А)</span> <span>Для адресации к строке <code>TLB</code>.</span></li><li class=\"q-opt\" data-opt=\"Б\" role=\"button\" tabindex=\"0\"><span class=\"opt-key\">Б)</span> <span>Для адресации к набору из состава <code>TLB</code>.</span></li><li class=\"q-opt\" data-opt=\"В\" role=\"button\" tabindex=\"0\"><span class=\"opt-key\">В)</span> <span>Для адресации к дескриптору страниц.</span></li></ul>",
    "a": "<p><strong>Б)</strong> Для адресации к набору из состава <code>TLB</code>.</p><p class=\"answer-note\">В TLB 8 наборов по 4 строки: поле индекса (биты 14–12 линейного адреса) выбирает номер набора, после чего ключ сравнивается с тегами внутри этого набора.</p>",
    "correct": [
      "Б"
    ]
  },
  {
    "c": "Тест №3m",
    "q": "Что означает фраза - процесс находится в активном состоянии?<ul class=\"q-options\"><li class=\"q-opt\" data-opt=\"А\" role=\"button\" tabindex=\"0\"><span class=\"opt-key\">А)</span> <span>Выполняются команды из состава процесса.</span></li><li class=\"q-opt\" data-opt=\"Б\" role=\"button\" tabindex=\"0\"><span class=\"opt-key\">Б)</span> <span>Для процесса выполняется ввод или вывод.</span></li><li class=\"q-opt\" data-opt=\"В\" role=\"button\" tabindex=\"0\"><span class=\"opt-key\">В)</span> <span>Процесс использует ресурсы ВС или конкурирует за них.</span></li></ul>",
    "a": "<p><strong>В)</strong> Процесс использует ресурсы ВС или конкурирует за них.</p><p class=\"answer-note\">К активным относятся состояния готовности, выполнения и ожидания — в них процесс потребляет ресурсы ВС или конкурирует за них (в отличие от пассивного состояния бездействия).</p>",
    "correct": [
      "В"
    ]
  },
  {
    "c": "Тест №3m",
    "q": "В чем принципиальная разница между внешними и внутренними прерываниями?<ul class=\"q-options\"><li class=\"q-opt\" data-opt=\"А\" role=\"button\" tabindex=\"0\"><span class=\"opt-key\">А)</span> <span>Порядком обработки конкретных прерываний.</span></li><li class=\"q-opt\" data-opt=\"Б\" role=\"button\" tabindex=\"0\"><span class=\"opt-key\">Б)</span> <span>Асинхронностью появления внешних прерываний относительно работы центрального процессора (ЦП).</span></li><li class=\"q-opt\" data-opt=\"В\" role=\"button\" tabindex=\"0\"><span class=\"opt-key\">В)</span> <span>Дисциплиной обслуживания прерываний.</span></li></ul>",
    "a": "<p><strong>Б)</strong> Асинхронностью появления внешних прерываний относительно работы центрального процессора (ЦП).</p><p class=\"answer-note\">Внешние прерывания (таймер, устройства ввода-вывода) возникают независимо и асинхронно по отношению к работе центрального процессора.</p>",
    "correct": [
      "Б"
    ]
  },
  {
    "c": "Тест №3m",
    "q": "Как используется виртуальный номер сегмента при отображении виртуальных адресов в физические?<ul class=\"q-options\"><li class=\"q-opt\" data-opt=\"А\" role=\"button\" tabindex=\"0\"><span class=\"opt-key\">А)</span> <span>Является одним из операндов при вычислении физического адреса.</span></li><li class=\"q-opt\" data-opt=\"Б\" role=\"button\" tabindex=\"0\"><span class=\"opt-key\">Б)</span> <span>Используется для определения местоположения дескриптора в таблице дескрипторов сегментов задачи.</span></li><li class=\"q-opt\" data-opt=\"В\" role=\"button\" tabindex=\"0\"><span class=\"opt-key\">В)</span> <span>Используется для контроля правильности адресации к сегменту.</span></li></ul>",
    "a": "<p><strong>Б)</strong> Используется для определения местоположения дескриптора в таблице дескрипторов сегментов задачи.</p><p class=\"answer-note\">Виртуальный номер сегмента S складывается с базовым адресом таблицы дескрипторов сегментов (из регистра процессора), задавая адрес нужного дескриптора.</p>",
    "correct": [
      "Б"
    ]
  },
  {
    "c": "Тест №3m",
    "q": "Какие значения должны содержать поле аргумента и поле функции в ячейке кэш памяти, как дополнительного механизма сегментно-страничной организации памяти?<ul class=\"q-options\"><li class=\"q-opt\" data-opt=\"А\" role=\"button\" tabindex=\"0\"><span class=\"opt-key\">А)</span> <span>Поле аргумента — виртуальный номер сегмента и номер страницы внутри этого сегмента, поле функции — начальный адрес таблицы дескрипторов страниц.</span></li><li class=\"q-opt\" data-opt=\"Б\" role=\"button\" tabindex=\"0\"><span class=\"opt-key\">Б)</span> <span>Поле аргумента — виртуальный номер сегмента и номер страницы внутри этого сегмента, поле функции — физический номер страницы.</span></li><li class=\"q-opt\" data-opt=\"В\" role=\"button\" tabindex=\"0\"><span class=\"opt-key\">В)</span> <span>Поле аргумента — виртуальный номер сегмента и начальный адрес таблицы дескрипторов сегментов, поле функции — физический номер страницы.</span></li></ul>",
    "a": "<p><strong>Б)</strong> Поле аргумента - виртуальный номер сегмента и номер страницы внутри этого сегмента, поле функции - физический номер страницы.</p><p class=\"answer-note\">Пара X = (S, P) однозначно идентифицирует виртуальную страницу в сегменте, а поле функции Y = F возвращает номер соответствующей физической страницы.</p>",
    "correct": [
      "Б"
    ]
  },
  {
    "c": "Тест №3m",
    "q": "Какие критические ресурсы фигурируют в задаче «Поставщик-Потребитель»?<ul class=\"q-options\"><li class=\"q-opt\" data-opt=\"А\" role=\"button\" tabindex=\"0\"><span class=\"opt-key\">А)</span> <span>Пул буферов.</span></li><li class=\"q-opt\" data-opt=\"Б\" role=\"button\" tabindex=\"0\"><span class=\"opt-key\">Б)</span> <span>Пул буферов, счётчик числа свободных буферов в пуле.</span></li><li class=\"q-opt\" data-opt=\"В\" role=\"button\" tabindex=\"0\"><span class=\"opt-key\">В)</span> <span>Пул буферов, счётчики числа свободных и занятых буферов в пуле.</span></li><li class=\"q-opt\" data-opt=\"Г\" role=\"button\" tabindex=\"0\"><span class=\"opt-key\">Г)</span> <span>Счётчики числа свободных и занятых буферов в пуле.</span></li></ul>",
    "a": "<p><strong>В)</strong> Пул буферов, счётчики числа свободных и занятых буферов в пуле.</p><p class=\"answer-note\">В решении с семафорами защищается сам пул буферов (двоичный семафор S) и счётчики числа занятых и свободных буферов (числовые семафоры SS и SN).</p>",
    "correct": [
      "В"
    ]
  },
  {
    "c": "Тест №3m",
    "q": "Процесс отправитель после обращения к синхронному примитиву <code>send()</code> блокируется:<ul class=\"q-options\"><li class=\"q-opt\" data-opt=\"А\" role=\"button\" tabindex=\"0\"><span class=\"opt-key\">А)</span> <span>До получения ответного сообщения от процесса-получателя.</span></li><li class=\"q-opt\" data-opt=\"Б\" role=\"button\" tabindex=\"0\"><span class=\"opt-key\">Б)</span> <span>До получения сообщения о крахе процесса-получателя.</span></li><li class=\"q-opt\" data-opt=\"В\" role=\"button\" tabindex=\"0\"><span class=\"opt-key\">В)</span> <span>До получения сообщения подтверждения о приёме от процесса-получателя.</span></li></ul>",
    "a": "<p><strong>В)</strong> До получения сообщения подтверждения о приёме от процесса получателя.</p><p class=\"answer-note\">В модели надёжного синхронного обмена ядро отправителя удерживает процесс в блокировке, пока не получит подтверждение приёма от получателя.</p>",
    "correct": [
      "В"
    ]
  },
  {
    "c": "Тест №3m",
    "q": "Для какой цели составной частью адреса сокета используется номер логического порта?<ul class=\"q-options\"><li class=\"q-opt\" data-opt=\"А\" role=\"button\" tabindex=\"0\"><span class=\"opt-key\">А)</span> <span>Используется как номер передаваемого сообщения.</span></li><li class=\"q-opt\" data-opt=\"Б\" role=\"button\" tabindex=\"0\"><span class=\"opt-key\">Б)</span> <span>Для определения типа соединения.</span></li><li class=\"q-opt\" data-opt=\"В\" role=\"button\" tabindex=\"0\"><span class=\"opt-key\">В)</span> <span>Чтобы идентифицировать процесс на конкретном компьютере.</span></li></ul>",
    "a": "<p><strong>В)</strong> Чтобы идентифицировать процесс на конкретном компьютере.</p><p class=\"answer-note\">IP-адрес указывает на конкретный компьютер в сети, а 16-битный номер порта — на конкретный процесс или сетевую службу на этом компьютере.</p>",
    "correct": [
      "В"
    ]
  },
  {
    "c": "Тест №3m",
    "q": "Какой из регистров процессора <code>i86</code> указывает на дескриптор кодового сегмента?<ul class=\"q-options\"><li class=\"q-opt\" data-opt=\"А\" role=\"button\" tabindex=\"0\"><span class=\"opt-key\">А)</span> <span><code>EIP</code></span></li><li class=\"q-opt\" data-opt=\"Б\" role=\"button\" tabindex=\"0\"><span class=\"opt-key\">Б)</span> <span><code>LDTR</code></span></li><li class=\"q-opt\" data-opt=\"В\" role=\"button\" tabindex=\"0\"><span class=\"opt-key\">В)</span> <span><code>CS</code></span></li><li class=\"q-opt\" data-opt=\"Г\" role=\"button\" tabindex=\"0\"><span class=\"opt-key\">Г)</span> <span><code>TR</code></span></li></ul>",
    "a": "<p><strong>В)</strong> <code>CS</code>.</p><p class=\"answer-note\">Селектор CS (Code Segment) хранит указатель на дескриптор текущего кодового сегмента в таблице GDT или LDT.</p>",
    "correct": [
      "В"
    ]
  }
];

  window.EXAM_TESTS = window.EXAM_TESTS || [];
  window.EXAM_TESTS.push({
    id: 'os_tests',
    subject: 'Тесты по ОС',
    meta: '41 карточка · Тесты №1, №1m, №2, №2m, №3m',
    description: 'Уникальные вопросы с интерактивным выбором варианта ответа и пояснениями по книге из тестов №1, №1m, №2, №2m и №3m (88 вопросов без повторов).',
    storageKey: 'os_tests_guap_trainer_state_v1',
    cards: RAW_CARDS.map(function (item, idx) {
      return {
        id: 'ost' + (idx + 1),
        c: item.c,
        q: item.q,
        a: item.a,
        correct: item.correct
      };
    })
  });
})();
