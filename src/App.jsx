function App() {
  return (
    <div className="page">
      <section className="hero">
        <div className="hero-inner">
          <div className="hero-logo">
            <img
              src="images/logo.png"
              alt="Логотип компании"
            />
          </div>
          <h1 className="header-title">Казахстанское производство 3D‑игрушек и изделий</h1>
          <p className="header-subtitle">
            Занимаемся 3D‑печатью и изготовлением качественных и безопасных игрушек,
            декоративных изделий, брелоков.
          </p>
        </div>
      </section>

      <div className="page-inner">
        <main>
          <section className="advantages">
            <h2 className="advantages-title">Мы лучшие в своем деле, и вот почему:</h2>
            <div className="advantages-grid" role="list">
              <div className="adv-card" role="listitem">
                Быстрое исполнение и гибкость
              </div>
              <div className="adv-card" role="listitem">
                Индивидуальный подход
              </div>
              <div className="adv-card" role="listitem">
                Качество и надежность
              </div>
              <div className="adv-card" role="listitem">
                Уникальность ассортимента
              </div>
            </div>
          </section>

          <section>
            <div className="block block-soft">
              <div className="grid-title-row">
                <h2 className="block-title gallery-title">Примеры работы</h2>
              </div>
              <div className="items-grid" aria-label="Примеры изделий">
                <div className="item-card">
                  <img
                    src="images/keychain-1.png"
                    alt="Пример 3D‑печати: брелок с логотипом"
                    className="item-image"
                  />
                  <div className="item-caption">Брелоки с логотипом или надписью</div>
                </div>
                <div className="item-card">
                  <img
                    src="images/toy-1.png"
                    alt="Пример 3D‑печати: небольшая фигурка"
                    className="item-image"
                  />
                  <div className="item-caption">Небольшие игрушки и фигурки</div>
                </div>
                <div className="item-card">
                  <img
                    src="images/model-1.png"
                    alt="Пример 3D‑печати: демонстрационная модель"
                    className="item-image"
                  />
                  <div className="item-caption">Демонстрационные модели изделий</div>
                </div>
                <div className="item-card">
                  <img
                    src="images/miniature-1.png"
                    alt="Пример 3D‑печати: миниатюра"
                    className="item-image"
                  />
                  <div className="item-caption">Миниатюры для витрин и макетов</div>
                </div>
                <div className="item-card">
                  <img
                    src="images/stand-1.png"
                    alt="Пример 3D‑печати: подставка под товар"
                    className="item-image"
                  />
                  <div className="item-caption">Оригинальные изделия</div>
                </div>
                <div className="item-card">
                  <img
                    src="images/prototype-1.png"
                    alt="Пример 3D‑печати: прототип детали"
                    className="item-image"
                  />
                  <div className="item-caption">Прототипы новых изделий</div>
                </div>
              </div>
              <p className="text-links">
                Также вы можете ознакомиться с другими моделями по данным ссылкам:
                <br />
                <a 
                    href="https://cults3d.com/en/search?q=toys"
                    target="_blank"
                    rel="noreferrer"
                  >
                    Cults3D
                </a>
                <br />
                <a
                    href="https://makerworld.com/ru/search/models?keyword=toys"
                    target="_blank"
                    rel="noreferrer"
                  >
                    MakerWorld
                </a>

              </p>
            </div>
          </section>

          <section>
            <h2 className="custom-title">
              Создадим вашу собственную модель по индивидуальному дизайну
            </h2>
            <p className="custom-text">
              Возможна разработка и доработка индивидуальных 3D‑моделей под ваши идеи.
              Если вы хотите воплотить свою задумку в жизнь, мы готовы помочь: наши
              опытные модельеры превратят ваши мечты, интересные задумки и уникальные
              дизайны в реальные изделия.
            </p>
          </section>
        </main>
      </div>

      <section className="contacts-full">
        <div className="contacts-full-inner">
          <h2 className="contacts-full-title">Контакты</h2>
          <ul className="contacts-full-list">
            <li>Telegram: @printhub01</li>
            <li>WhatsApp: +7&nbsp;777&nbsp;992‑22‑68</li>
          </ul>
        </div>
      </section>
    </div>
  );
}

export default App;


