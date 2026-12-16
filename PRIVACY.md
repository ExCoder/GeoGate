# Данные GeoGate Free 0.1

GeoGate локально читает список запущенных процессов, пути и время запуска для выбора программы. Отдельного аккаунта, рекламных модулей и отправки аналитики автору в этой версии нет.

* Адрес, порт, тип прокси, логин, параметры выбора и пути выбранных файлов сохраняются локально в config.json. Windows — %APPDATA%\GeoGate Free, macOS — ~/Library/Application Support/GeoGate Free, Linux — ~/.config/GeoGate Free. Настройки хранятся до удаления. Не публикуйте этот файл.
* Пароль хранится в системном хранилище Windows или связке ключей macOS. В Linux пароль действует в течение сеанса. Вставка из буфера обмена вызывается пользователем.
* При проверке выполняется запрос к [IPinfo](https://ipinfo.io/privacy-policy) через заданный прокси. Сервис видит адрес выхода. Для SOCKS5 отдельно проверяется возможность UDP-соединения с прокси.
* Прокси получает данные авторизации и обрабатывает перенаправленные соединения. Оператор может видеть адреса назначения и незашифрованные данные. Встроенного перехвата и расшифровки HTTPS нет. Запросы DNS могут выполняться системой напрямую.
* Сайт и загрузки размещены на [GitHub](https://docs.github.com/en/site-policy/privacy-policies/github-general-privacy-statement). Сообщения в GitHub Issues публичны. Для связи с [автором](https://github.com/ExCoder) укажите версию системы и описание проблемы без секретов и персональных данных.


## Статистика сайта

На двух страницах сайта мы считаем просмотры и нажатия на загрузку по платформам. Учитываем язык страницы, страну соединения и короткую метку utm_source или последние две части домена источника. Если источник скрыт, он попадает в «Прямые / неизвестно». Не указывайте личные данные в метках. Полный адрес перехода, содержимое форм, логины и данные прокси в счётчик не отправляются.

Счётчик работает на [Cloudflare](https://www.cloudflare.com/privacypolicy/). Для приблизительного подсчёта уникальных посещений за сутки сервер вычисляет временную метку с помощью HMAC из даты, сетевого IP и семейства браузера. Исходные IP и строки браузера не записываются в нашу базу. При смене дня по Тбилиси метки меняются, прошлые очищаются ежечасной задачей. Сводки сайта хранятся до 90 дней. Общие числа загрузок файлов GitHub фиксируются отдельно без данных посетителей.

Мы не используем cookies или локальное хранилище для этой статистики. Сигналы Do Not Track и Global Privacy Control отключают наш счётчик. Для отключения на конкретной странице откройте её с параметром `?stats=off`. Это не отключает обработку обычных сетевых запросов инфраструктурой GitHub. Изменение относится только к сайту.

## Website analytics

Our Cloudflare counter aggregates page views and download clicks by page language, country and referral domain suffix or utm_source. We use the date, IP address and browser family to compute a daily keyed tag for approximate visitor counts. Our database stores no raw IP addresses or user-agent strings. Previous days’ tags are purged hourly. Site aggregates are retained for up to 90 days. GitHub asset counters are recorded separately. No analytics cookies or browser storage are used. DNT, Global Privacy Control or `?stats=off` disable the page counter. The desktop app has no new telemetry.
